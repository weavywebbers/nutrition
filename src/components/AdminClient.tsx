"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Lock, LogOut, ShieldAlert, Trash2 } from "lucide-react";

const EDGE_BASE = process.env.NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL || "";

interface LeadItem {
  refId: string;
  fullName: string;
  email: string;
  goal: string;
  program: string;
  timeWindow: string;
  createdAt: string;
  reason?: string;
}

interface PendingReviewItem {
  filename: string;
  id: string;
  clientName: string;
  city: string;
  specialty: string;
  program: string;
  quote: string;
  date: string;
}

export function AdminClient() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [pendingReviews, setPendingReviews] = useState<PendingReviewItem[]>([]);
  const [quarantined, setQuarantined] = useState<LeadItem[]>([]);
  const [statusNote, setStatusNote] = useState("");

  async function loadDashboard() {
    if (!EDGE_BASE) {
      setChecking(false);
      return;
    }
    try {
      const res = await fetch(`${EDGE_BASE}/admin-api?action=dashboard`, {
        credentials: "include",
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as {
          leads?: LeadItem[];
          pendingReviews?: PendingReviewItem[];
          quarantined?: LeadItem[];
        };
        setAuthenticated(true);
        setLeads(data.leads || []);
        setPendingReviews(data.pendingReviews || []);
        setQuarantined(data.quarantined || []);
      }
    } catch {
      setAuthError("Unable to reach admin edge function.");
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAuthError("");

    if (!EDGE_BASE) {
      setAuthError(
        "Admin edge endpoint is not configured yet. Set NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL and deploy supabase/functions/admin-api."
      );
      return;
    }

    try {
      const res = await fetch(`${EDGE_BASE}/admin-api?action=login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Invalid credentials.");
        return;
      }
      setPassword("");
      await loadDashboard();
    } catch {
      setAuthError("Unable to sign in right now.");
    }
  }

  async function handleLogout() {
    if (EDGE_BASE) {
      await fetch(`${EDGE_BASE}/admin-api?action=logout`, {
        method: "POST",
        credentials: "include",
      });
    }
    setAuthenticated(false);
    setLeads([]);
    setPendingReviews([]);
    setQuarantined([]);
  }

  async function handleReviewAction(filename: string, decision: "approve" | "reject") {
    setStatusNote("");
    try {
      const res = await fetch(`${EDGE_BASE}/admin-api?action=${decision}-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ filename }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatusNote(data.error || "Action failed.");
        return;
      }
      setPendingReviews((prev) => prev.filter((item) => item.filename !== filename));
      setStatusNote(
        decision === "approve"
          ? "Review moved to content/reviews/approved/ in GitHub."
          : "Pending review removed."
      );
    } catch {
      setStatusNote("Network error while moderating review.");
    }
  }

  if (checking) {
    return (
      <div className="rounded-2xl border border-border-hairline bg-surface p-8 text-sm text-ink-muted">
        Checking session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-sage">
          <Lock className="h-4 w-4" aria-hidden="true" />
          <span>Protected clinic moderation</span>
        </div>
        <h1 className="mt-3 font-editorial text-3xl font-normal text-ink">Sign in</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Credentials are verified inside the Deno Edge Function and issue a signed HttpOnly
          session cookie.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-user" className="block text-sm font-medium text-ink">
              Username
            </label>
            <input
              id="admin-user"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink"
            />
          </div>

          <div>
            <label htmlFor="admin-pass" className="block text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="admin-pass"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink"
            />
          </div>

          {authError ? (
            <p
              role="alert"
              className="rounded-lg border border-terracotta/40 bg-terracotta-soft px-4 py-3 text-sm text-[#7A3F29]"
            >
              {authError}
            </p>
          ) : null}

          <button
            type="submit"
            className="editorial-btn flex min-h-[48px] w-full items-center justify-center rounded-full bg-sage px-6 py-3 text-sm font-medium text-white hover:bg-sage-hover"
          >
            Sign in to moderation desk
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-5">
        <div>
          <h1 className="font-editorial text-3xl font-normal text-ink">Moderation Desk</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Verified consultation leads, pending client stories, and spam quarantine.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-surface-warm"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign out
        </button>
      </div>

      {statusNote ? (
        <p className="rounded-lg bg-sage-soft px-4 py-3 text-sm text-sage">{statusNote}</p>
      ) : null}

      {/* Verified Leads */}
      <section>
        <h2 className="font-editorial text-2xl font-medium text-ink">
          Verified Leads ({leads.length})
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border-hairline bg-surface">
          {leads.length === 0 ? (
            <p className="p-6 text-sm text-ink-muted">No verified leads in queue yet.</p>
          ) : (
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-hairline bg-canvas text-xs uppercase tracking-[0.06em] text-ink-subtle">
                  <th className="p-4">Client</th>
                  <th className="p-4">Goal &amp; Tier</th>
                  <th className="p-4">Window</th>
                  <th className="p-4">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline">
                {leads.map((lead) => (
                  <tr key={lead.refId}>
                    <td className="p-4">
                      <p className="font-medium text-ink">{lead.fullName}</p>
                      <p className="text-xs text-ink-subtle">{lead.email}</p>
                    </td>
                    <td className="p-4 text-ink-muted">
                      {lead.goal} · {lead.program}
                    </td>
                    <td className="p-4 text-ink-muted">{lead.timeWindow}</td>
                    <td className="p-4 text-xs text-ink-subtle">
                      {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* Pending Reviews */}
      <section>
        <h2 className="font-editorial text-2xl font-medium text-ink">
          Pending Reviews ({pendingReviews.length})
        </h2>
        <div className="mt-4 space-y-4">
          {pendingReviews.length === 0 ? (
            <div className="rounded-2xl border border-border-hairline bg-surface p-6 text-sm text-ink-muted">
              No pending reviews awaiting moderation.
            </div>
          ) : (
            pendingReviews.map((review) => (
              <article
                key={review.filename}
                className="rounded-2xl border border-border-hairline bg-surface p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#8E543B]">
                      {review.specialty} · {review.program}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-medium text-ink">
                      {review.clientName} ({review.city})
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleReviewAction(review.filename, "approve")}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-sage px-4 py-1.5 text-xs font-medium text-white hover:bg-sage-hover"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReviewAction(review.filename, "reject")}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-4 py-1.5 text-xs font-medium text-ink hover:bg-surface-warm"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Reject
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">“{review.quote}”</p>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Collapsed Quarantined tab */}
      <section>
        <details className="rounded-2xl border border-border-hairline bg-surface">
          <summary className="flex cursor-pointer list-none items-center justify-between p-5 text-sm font-medium text-ink-muted">
            <span className="inline-flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-terracotta" aria-hidden="true" />
              Quarantined submissions ({quarantined.length})
            </span>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </summary>
          <div className="border-t border-border-hairline p-5">
            {quarantined.length === 0 ? (
              <p className="text-sm text-ink-subtle">No quarantined spam items.</p>
            ) : (
              <ul className="divide-y divide-border-hairline text-sm">
                {quarantined.map((item) => (
                  <li key={item.refId} className="flex flex-wrap justify-between gap-2 py-3">
                    <div>
                      <p className="font-medium text-ink">{item.fullName || "Unnamed"}</p>
                      <p className="text-xs text-ink-subtle">{item.email}</p>
                    </div>
                    <span className="rounded-full bg-terracotta-soft px-3 py-1 text-xs text-[#8E543B]">
                      {item.reason || "Flagged by spam filter"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </details>
      </section>
    </div>
  );
}
