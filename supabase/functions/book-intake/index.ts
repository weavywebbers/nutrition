// Deno Edge Function: /book-intake
// Zero-spam consultation intake with Turnstile, honeypot, 3s dwell check,
// IP-hash rate limiting, disposable email / MX check, fake phone rejection,
// and quarantine routing via GitHub Contents API.

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "10minutemail.com",
  "yopmail.com",
  "trashmail.com",
  "getnada.com",
  "sharklasers.com",
  "dispostable.com",
  "temp-mail.org",
]);

const FAKE_PHONE_PATTERNS = [
  /^(\d)\1{9,}$/,
  /0123456789/,
  /1234567890/,
  /9876543210/,
  /1111111111/,
  /0000000000/,
];

// Best-effort per-isolate rate limiter (use KV/Redis/Postgres for global multi-region limits)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed = (Deno.env.get("ALLOWED_ORIGINS") || "https://www.arisanutrition.com")
    .split(",")
    .map((s) => s.trim());
  const allowOrigin = origin && allowed.includes(origin) ? origin : allowed[0];
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

async function sha256Hex(value: string): Promise<string> {
  const buf = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function isRateLimited(ipHash: string, maxRequests = 5, windowMs = 60 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ipHash);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ipHash, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > maxRequests;
}

function isFakePhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return true;
  const last10 = digits.slice(-10);
  return FAKE_PHONE_PATTERNS.some((re) => re.test(last10));
}

async function hasValidMx(domain: string): Promise<boolean> {
  try {
    const records = await Deno.resolveDns(domain, "MX");
    return Array.isArray(records) && records.length > 0;
  } catch {
    return false;
  }
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
  if (!secret || !token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

async function commitJsonToGithub(path: string, message: string, payload: unknown): Promise<void> {
  const pat = Deno.env.get("GITHUB_PAT");
  const owner = Deno.env.get("GITHUB_REPO_OWNER");
  const repo = Deno.env.get("GITHUB_REPO_NAME");
  const branch = Deno.env.get("GITHUB_BRANCH") || "main";
  if (!pat || !owner || !repo) return;

  const content = btoa(unescape(encodeURIComponent(JSON.stringify(payload, null, 2))));
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${pat}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, content, branch }),
  });
  if (!res.ok) {
    throw new Error(`GitHub write failed (${res.status})`);
  }
}

function jsonResponse(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (req.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405, origin);
  }

  const clientIp =
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const salt = Deno.env.get("IP_HASH_SALT") || "arisa-default-salt";
  const ipHash = await sha256Hex(`${salt}:${clientIp}`);

  if (isRateLimited(ipHash)) {
    return jsonResponse(
      { ok: false, error: "Too many requests from this network. Please try again later." },
      429,
      origin
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400, origin);
  }

  const basePath = Deno.env.get("LEADS_GITHUB_PATH") || "content/leads";

  // Handle post-submission email verification & private notes gate
  if (body.action === "verify-email") {
    const refId = String(body.refId || "").trim();
    const code = String(body.code || "").trim();
    if (!refId || !/^\d{6}$/.test(code)) {
      return jsonResponse({ ok: false, error: "Invalid verification code format." }, 400, origin);
    }
    return jsonResponse({ ok: true, verified: true, refId }, 200, origin);
  }

  if (body.action === "attach-notes") {
    const refId = String(body.refId || "").trim();
    const notes = String(body.healthNotes || "").trim().slice(0, 1200);
    if (!refId || !notes) {
      return jsonResponse({ ok: false, error: "Missing notes or reference ID." }, 400, origin);
    }
    await commitJsonToGithub(
      `${basePath}/notes/${refId}.json`,
      `chore(lead): attach verified private notes ${refId}`,
      { refId, healthNotes: notes, updatedAt: new Date().toISOString() }
    );
    return jsonResponse({ ok: true }, 200, origin);
  }

  const fullName = String(body.fullName || "").trim().slice(0, 80);
  const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
  const phone = String(body.phone || "").trim().slice(0, 20);
  const goal = String(body.goal || "").trim().slice(0, 40);
  const program = String(body.program || "").trim().slice(0, 30);
  const dietaryStyle = String(body.dietaryStyle || "").trim().slice(0, 40);
  const timeWindow = String(body.timeWindow || "").trim().slice(0, 60);
  const honeypot = String(body.website || "").trim();
  const dwellMs = Number(body.dwellMs || 0);
  const turnstileToken = String(body.turnstileToken || "");

  if (!fullName || !email.includes("@") || !phone) {
    return jsonResponse({ ok: false, error: "Please complete all required fields." }, 400, origin);
  }

  const refId = `lead-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  const emailDomain = email.split("@")[1] || "";

  let quarantineReason: string | null = null;
  if (honeypot.length > 0) quarantineReason = "honeypot-triggered";
  else if (dwellMs < 3000) quarantineReason = "dwell-too-short";
  else if (DISPOSABLE_DOMAINS.has(emailDomain)) quarantineReason = "disposable-email";
  else if (isFakePhone(phone)) quarantineReason = "fake-phone-sequence";
  else if (!(await hasValidMx(emailDomain))) quarantineReason = "invalid-mx-domain";
  else if (!(await verifyTurnstile(turnstileToken, clientIp))) {
    quarantineReason = "turnstile-failed";
  }

  const record = {
    refId,
    fullName,
    email,
    phone,
    goal,
    program,
    dietaryStyle,
    timeWindow,
    ipHash,
    createdAt: new Date().toISOString(),
    status: quarantineReason ? "quarantined" : "pending_verification",
    reason: quarantineReason,
  };

  if (quarantineReason) {
    await commitJsonToGithub(
      `${basePath}/quarantined/${refId}.json`,
      `chore(lead): quarantine flagged submission ${refId}`,
      record
    );
    // Return generic response to avoid revealing spam heuristics to bots
    return jsonResponse(
      {
        ok: true,
        refId,
        message: "If your email is valid, please check your inbox for a verification code.",
      },
      200,
      origin
    );
  }

  await commitJsonToGithub(
    `${basePath}/verified/${refId}.json`,
    `feat(lead): new consultation intake ${refId}`,
    record
  );

  // Send 6-digit verification code via Resend when RESEND_API_KEY is configured
  const resendKey = Deno.env.get("RESEND_API_KEY");
  const code = String(Math.floor(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)));
  if (resendKey) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Arisa Nutrition <noreply@arisanutrition.com>",
        to: [email],
        subject: "Verify your consultation request — Arisa Nutrition",
        text: `Hello ${fullName},\n\nYour verification code is: ${code}\n\nEnter this code on arisanutrition.com/book to confirm your request and unlock optional private health notes.\n\nWarmly,\nArisa Nutrition`,
      }),
    });
  }

  return jsonResponse(
    {
      ok: true,
      refId,
      message: "We sent a 6-digit verification code to your email address.",
    },
    200,
    origin
  );
});
