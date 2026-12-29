// Deno Edge Function: /submit-review
// Commits pending review JSON (and optional base64 image) into content/reviews/pending/
// via GitHub Contents API using a fine-grained PAT from .env.

const ALLOWED_IMAGE_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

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

function jsonResponse(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
  });
}

async function githubPutFile(path: string, message: string, base64Content: string) {
  const pat = Deno.env.get("GITHUB_PAT");
  const owner = Deno.env.get("GITHUB_REPO_OWNER");
  const repo = Deno.env.get("GITHUB_REPO_NAME");
  const branch = Deno.env.get("GITHUB_BRANCH") || "main";
  if (!pat || !owner || !repo) {
    throw new Error("GitHub Contents API secrets are not configured.");
  }

  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${pat}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, content: base64Content, branch }),
  });

  if (!res.ok) {
    throw new Error(`GitHub Contents API failed with ${res.status}`);
  }
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (req.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405, origin);
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400, origin);
  }

  const clientName = String(body.clientName || "").trim().slice(0, 60);
  const city = String(body.city || "").trim().slice(0, 50);
  const specialty = String(body.specialty || "").trim().slice(0, 60);
  const specialtySlug = String(body.specialtySlug || "").trim().replace(/[^a-z0-9-]/g, "");
  const program = String(body.program || "").trim().slice(0, 60);
  const quote = String(body.quote || "").trim().slice(0, 600);
  const consent = Boolean(body.consent);

  if (!consent) {
    return jsonResponse({ ok: false, error: "Publication consent is required." }, 400, origin);
  }
  if (!clientName || !city || !specialtySlug || quote.length < 20) {
    return jsonResponse(
      { ok: false, error: "Please complete all required review fields (min 20 chars)." },
      400,
      origin
    );
  }

  const reviewId = `review-${Date.now()}-${crypto.randomUUID().slice(0, 6)}`;
  let imagePath: string | undefined;

  try {
    if (body.image && typeof body.image === "object") {
      const img = body.image as { base64?: string; type?: string };
      const ext = img.type ? ALLOWED_IMAGE_TYPES.get(img.type) : undefined;
      if (ext && typeof img.base64 === "string" && img.base64.length > 0) {
        // Approximate byte cap ~2 MB
        if (img.base64.length > 2_800_000) {
          return jsonResponse({ ok: false, error: "Image exceeds 2 MB limit." }, 400, origin);
        }
        imagePath = `content/reviews/pending/${reviewId}.${ext}`;
        await githubPutFile(
          imagePath,
          `feat(reviews): add pending review image ${reviewId}`,
          img.base64
        );
      }
    }

    const reviewPayload = {
      id: reviewId,
      clientName,
      city,
      specialty,
      specialtySlug,
      program,
      quote,
      date: new Date().toISOString().slice(0, 10),
      consent: true,
      ...(imagePath ? { pendingImagePath: imagePath } : {}),
    };

    const jsonBase64 = btoa(
      unescape(encodeURIComponent(JSON.stringify(reviewPayload, null, 2)))
    );
    await githubPutFile(
      `content/reviews/pending/${reviewId}.json`,
      `feat(reviews): queue pending review from ${clientName}`,
      jsonBase64
    );

    return jsonResponse({ ok: true, id: reviewId }, 201, origin);
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save review." },
      500,
      origin
    );
  }
});
