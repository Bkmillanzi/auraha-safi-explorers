/**
 * Talking to the editor service on the VPS.
 *
 * When the service is installed the editor uses it: the owner signs in with a
 * PIN, the PIN is checked server side, and nothing sensitive is kept on her
 * device. When it is not installed — running the site locally, or before the
 * service is set up — the editor falls back to the GitHub token it used
 * before, so the two can live side by side.
 *
 * Sign-in is a cookie set by the server: HttpOnly, so this code cannot read
 * it and neither can anything else running on the page.
 */

import { asset } from "@/lib/basePath";

const API = () => asset("/api");

export type Job = {
  id: string;
  state: "running" | "done" | "failed";
  steps: { at: number; text: string }[];
  error: string | null;
};

async function call(path: string, init: RequestInit = {}) {
  const res = await fetch(API() + path, {
    credentials: "same-origin",
    ...init,
    headers: { ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `The server said ${res.status}.`);
  return data;
}

/** Is the service there at all? Decides which way the editor works. */
export async function serverIsAvailable(): Promise<boolean> {
  try {
    const res = await fetch(API() + "/session", {
      credentials: "same-origin",
      // Don't leave the owner looking at a blank screen if the box is down.
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return false;
    const data = await res.json();
    return typeof data?.signedIn === "boolean";
  } catch {
    return false;
  }
}

export const session = () => call("/session") as Promise<{ signedIn: boolean; expires?: number }>;

export const signIn = (pin: string) =>
  call("/login", { method: "POST", body: JSON.stringify({ pin }) }) as Promise<{ expires: number }>;

export const signOut = () => call("/logout", { method: "POST" });

export const content = () => call("/content") as Promise<Record<string, Record<string, unknown>>>;

export const save = (files: { path: string; content: string; encoding?: string }[], message: string) =>
  call("/save", { method: "POST", body: JSON.stringify({ files, message }) }) as Promise<{ job: string }>;

export const job = (id: string) => call(`/job/${id}`) as Promise<Job>;

/** Poll a publish until it finishes, reporting each step as it happens. */
export async function waitForPublish(id: string, onStep: (text: string) => void): Promise<void> {
  let seen = 0;
  for (;;) {
    await new Promise(r => setTimeout(r, 1500));
    const current = await job(id);
    for (const s of current.steps.slice(seen)) onStep(s.text);
    seen = current.steps.length;
    if (current.state === "done") return;
    if (current.state === "failed") throw new Error(current.error || "Publishing failed.");
  }
}
