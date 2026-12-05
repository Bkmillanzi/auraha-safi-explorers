/**
 * The bit of the GitHub API the editor needs.
 *
 * Saving writes every changed file in ONE commit, through the git data API
 * (blobs → tree → commit → move the branch). Doing it file by file with the
 * simpler contents API would produce a commit and a deploy per file, so a save
 * touching four sections would rebuild the site four times.
 *
 * The token never leaves the browser. It is the client's own fine-grained
 * token, scoped to this repository's contents, kept in localStorage.
 */

export const REPO_OWNER = "Bkmillanzi";
export const REPO_NAME = "auraha-safi-explorers";
export const BRANCH = "main";

const API = "https://api.github.com";

export type GitHubFile = {
  /** Path in the repository, e.g. content/faqs.json */
  path: string;
  /** UTF-8 text, or base64 when `encoding` says so. */
  content: string;
  encoding?: "utf-8" | "base64";
};

class GitHubError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "GitHubError";
  }
}

async function call(token: string, path: string, init: RequestInit = {}) {
  const res = await fetch(API + path, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });

  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      if (body?.message) detail = body.message;
    } catch {
      /* keep the status text */
    }
    throw new GitHubError(detail, res.status);
  }

  return res.json();
}

/** Human wording for the failures that actually happen here. */
export function explain(error: unknown): string {
  if (error instanceof GitHubError) {
    if (error.status === 401) return "That token was not accepted. It may have been typed wrong, or revoked.";
    if (error.status === 403) return "The token does not have permission to write to this repository. It needs Contents: Read and write.";
    if (error.status === 404) return "The repository could not be found with this token. Check that the token was issued for it.";
    if (error.status === 409) return "Someone else saved while you were editing. Reload the editor and make the change again.";
    if (error.status === 422) return `GitHub refused the change: ${error.message}`;
    return `GitHub said: ${error.message}`;
  }
  if (error instanceof TypeError) return "Could not reach GitHub. Check the internet connection and try again.";
  return error instanceof Error ? error.message : String(error);
}

/** Does this token work, and can it write here? */
export async function checkToken(token: string): Promise<{ login: string; canWrite: boolean }> {
  const repo = await call(token, `/repos/${REPO_OWNER}/${REPO_NAME}`);
  const user = await call(token, "/user").catch(() => ({ login: "your account" }));
  return { login: user.login ?? "your account", canWrite: Boolean(repo.permissions?.push) };
}

/** The current text of a file on the branch. */
export async function readFile(token: string, path: string): Promise<string> {
  const data = await call(token, `/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}?ref=${BRANCH}`);
  // atob gives bytes; decode them as UTF-8 so accented characters survive
  const bytes = Uint8Array.from(atob(data.content.replace(/\n/g, "")), c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/** Write every file in one commit and move the branch to it. */
export async function commitFiles(
  token: string,
  files: GitHubFile[],
  message: string,
  onProgress?: (step: string) => void,
): Promise<string> {
  const base = `/repos/${REPO_OWNER}/${REPO_NAME}`;

  onProgress?.("Finding the current version");
  const ref = await call(token, `${base}/git/ref/heads/${BRANCH}`);
  const headSha: string = ref.object.sha;
  const headCommit = await call(token, `${base}/git/commits/${headSha}`);

  onProgress?.(`Uploading ${files.length} file${files.length === 1 ? "" : "s"}`);
  const blobs = await Promise.all(
    files.map(async file => {
      const blob = await call(token, `${base}/git/blobs`, {
        method: "POST",
        body: JSON.stringify({
          content: file.content,
          encoding: file.encoding === "base64" ? "base64" : "utf-8",
        }),
      });
      return { path: file.path, mode: "100644" as const, type: "blob" as const, sha: blob.sha };
    }),
  );

  onProgress?.("Recording the change");
  const tree = await call(token, `${base}/git/trees`, {
    method: "POST",
    body: JSON.stringify({ base_tree: headCommit.tree.sha, tree: blobs }),
  });

  const commit = await call(token, `${base}/git/commits`, {
    method: "POST",
    body: JSON.stringify({ message, tree: tree.sha, parents: [headSha] }),
  });

  onProgress?.("Publishing");
  await call(token, `${base}/git/refs/heads/${BRANCH}`, {
    method: "PATCH",
    body: JSON.stringify({ sha: commit.sha, force: false }),
  });

  return commit.sha;
}

/** The most recent deploy run, so the editor can say whether the site is live yet. */
export async function latestRun(token: string): Promise<{ status: string; conclusion: string | null; url: string } | null> {
  try {
    const data = await call(token, `/repos/${REPO_OWNER}/${REPO_NAME}/actions/runs?branch=${BRANCH}&per_page=1`);
    const run = data.workflow_runs?.[0];
    if (!run) return null;
    return { status: run.status, conclusion: run.conclusion, url: run.html_url };
  } catch {
    // Reading Actions needs its own permission; the editor works without it.
    return null;
  }
}
