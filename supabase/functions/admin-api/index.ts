// Deno Edge Function: /admin-api
// Verifies .env ADMIN_USERNAME / ADMIN_PASSWORD, issues a signed HttpOnly cookie,
// lists verified leads / pending reviews / quarantined submissions, and approves
// or removes pending reviews in GitHub Contents API.

const COOKIE_NAME = "arisa_admin_session";
const SESSION_TTL_SEC = 60 * 60 * 8; // 8 hours

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed = (Deno.env.get("ALLOWED_ORIGINS") || "https://www.arisanutrition.com")
    .split(",")
    .map((s) => s.trim());
  const allowOrigin = origin && allowed.includes(origin) ? origin : allowed[0];
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function constantTimeEquals(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i];
  return diff === 0;
}

async function signPayload(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function verifySessionCookie(req: Request): Promise<boolean> {
  const secret = Deno.env.get("ADMIN_SESSION_SECRET");
  if (!secret) return false;
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;

  const [payloadB64, sig] = match[1].split(".");
  if (!payloadB64 || !sig) return false;
  const expected = await signPayload(payloadB64, secret);
  if (!constantTimeEquals(sig, expected)) return false;

  try {
    const parsed = JSON.parse(atob(payloadB64)) as { exp?: number };
    return typeof parsed.exp === "number" && parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

async function githubFetch(path: string, init?: RequestInit) {
  const pat = Deno.env.get("GITHUB_PAT");
  const owner = Deno.env.get("GITHUB_REPO_OWNER");
  const repo = Deno.env.get("GITHUB_REPO_NAME");
  if (!pat || !owner || !repo) return null;

  return fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${pat}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
}

async function listJsonDirectory<T>(dirPath: string): Promise<Array<T & { filename: string; sha: string }>> {
  const res = await githubFetch(dirPath);
  if (!res || !res.ok) return [];
  const entries = (await res.json()) as Array<{ name: string; download_url: string; sha: string }>;
  const jsonEntries = entries.filter((e) => e.name.endsWith(".json"));
  const items = await Promise.all(
    jsonEntries.map(async (entry) => {
      try {
        const raw = await fetch(entry.download_url).then((r) => r.json());
        return { ...(raw as T), filename: entry.name, sha: entry.sha };
      } catch {
        return null;
      }
    })
  );
  return items.filter(Boolean) as Array<T & { filename: string; sha: string }>;
}

function jsonResponse(
  body: unknown,
  status: number,
  origin: string | null,
  extraHeaders?: Record<string, string>
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin), ...(extraHeaders || {}) },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }

  const url = new URL(req.url);
  const action = url.searchParams.get("action") || "";

  if (action === "login" && req.method === "POST") {
    const adminUser = Deno.env.get("ADMIN_USERNAME") || "";
    const adminPass = Deno.env.get("ADMIN_PASSWORD") || "";
    const secret = Deno.env.get("ADMIN_SESSION_SECRET") || "";

    if (!adminUser || !adminPass || !secret) {
      return jsonResponse({ ok: false, error: "Admin secrets not configured." }, 500, origin);
    }

    const body = (await req.json()) as { username?: string; password?: string };
    const validUser = constantTimeEquals(String(body.username || ""), adminUser);
    const validPass = constantTimeEquals(String(body.password || ""), adminPass);

    if (!validUser || !validPass) {
      return jsonResponse({ ok: false, error: "Invalid credentials." }, 401, origin);
    }

    const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
    const payloadB64 = btoa(JSON.stringify({ sub: adminUser, exp }));
    const signature = await signPayload(payloadB64, secret);
    const cookie = `${COOKIE_NAME}=${payloadB64}.${signature}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_SEC}`;

    return jsonResponse({ ok: true }, 200, origin, { "Set-Cookie": cookie });
  }

  if (action === "logout" && req.method === "POST") {
    const cookie = `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
    return jsonResponse({ ok: true }, 200, origin, { "Set-Cookie": cookie });
  }

  if (!(await verifySessionCookie(req))) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401, origin);
  }

  const leadsBase = Deno.env.get("LEADS_GITHUB_PATH") || "content/leads";
  const branch = Deno.env.get("GITHUB_BRANCH") || "main";

  if (action === "dashboard" && req.method === "GET") {
    const [leads, pendingReviews, quarantined] = await Promise.all([
      listJsonDirectory(`${leadsBase}/verified`),
      listJsonDirectory("content/reviews/pending"),
      listJsonDirectory(`${leadsBase}/quarantined`),
    ]);
    return jsonResponse({ ok: true, leads, pendingReviews, quarantined }, 200, origin);
  }

  if ((action === "approve-review" || action === "reject-review") && req.method === "POST") {
    const body = (await req.json()) as { filename?: string };
    const filename = String(body.filename || "").replace(/[^a-zA-Z0-9._-]/g, "");
    if (!filename || !filename.endsWith(".json")) {
      return jsonResponse({ ok: false, error: "Invalid filename." }, 400, origin);
    }

    const pendingRes = await githubFetch(`content/reviews/pending/${filename}`);
    if (!pendingRes || !pendingRes.ok) {
      return jsonResponse({ ok: false, error: "Pending review not found." }, 404, origin);
    }
    const pendingMeta = (await pendingRes.json()) as { content: string; sha: string };

    if (action === "approve-review") {
      const approveRes = await githubFetch(`content/reviews/approved/${filename}`, {
        method: "PUT",
        body: JSON.stringify({
          message: `feat(reviews): approve ${filename}`,
          content: pendingMeta.content.replace(/\n/g, ""),
          branch,
        }),
      });
      if (!approveRes || !approveRes.ok) {
        return jsonResponse({ ok: false, error: "Failed to promote review." }, 500, origin);
      }
    }

    const deleteRes = await githubFetch(`content/reviews/pending/${filename}`, {
      method: "DELETE",
      body: JSON.stringify({
        message: `chore(reviews): remove pending ${filename}`,
        sha: pendingMeta.sha,
        branch,
      }),
    });
    if (!deleteRes || !deleteRes.ok) {
      return jsonResponse({ ok: false, error: "Failed to clean pending queue." }, 500, origin);
    }

    return jsonResponse({ ok: true }, 200, origin);
  }

  return jsonResponse({ ok: false, error: "Unknown action" }, 400, origin);
});
