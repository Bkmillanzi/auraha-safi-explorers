/**
 * The editor service for aurahasafi.com.
 *
 * Runs on the VPS so that the owner signs in with a PIN and nothing else —
 * no access token on her computer, no per-device setup, any device she picks
 * up. The PIN is checked here, server side, which is the whole reason this
 * exists: on the static site there was nowhere to check it.
 *
 * Deliberately zero dependencies. Everything is Node builtins, so there is no
 * npm install on the server, no supply chain to watch, and nothing to patch
 * but Node itself. It is a small, boring program on a box that also runs
 * mailcow; keep it that way.
 *
 * It listens on localhost only. nginx terminates TLS and proxies /api/ here.
 */

import { createServer } from "node:http";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const run = promisify(execFile);
const scryptAsync = promisify(scrypt);

/* ------------------------------------------------------------------ config */

const cfg = {
  port: Number(process.env.PORT || 8787),
  host: process.env.HOST || "127.0.0.1",
  /** Working checkout the build runs in. */
  repo: process.env.REPO_DIR || "/srv/auraha-site",
  /** Where nginx serves the site from. */
  webroot: process.env.WEB_ROOT || "/var/www/aurahasafi.com",
  /** scrypt hash of the PIN, as `salt:hash` hex. Made by `npm run server:pin`. */
  pinHash: process.env.ADMIN_PIN_HASH || "",
  /** Signs session cookies. Any long random string; changing it signs everyone out. */
  secret: process.env.SESSION_SECRET || "",
  /** Optional: lets the service push the owner's edits to GitHub for history. */
  githubToken: process.env.GITHUB_TOKEN || "",
  /** Minutes a wrong-PIN lockout lasts. */
  lockoutMinutes: Number(process.env.LOCKOUT_MINUTES || 15),
  maxAttempts: Number(process.env.MAX_ATTEMPTS || 5),
};

for (const required of ["pinHash", "secret"]) {
  if (!cfg[required]) {
    console.error(`Refusing to start: ${required === "pinHash" ? "ADMIN_PIN_HASH" : "SESSION_SECRET"} is not set.`);
    console.error("See server/README.md.");
    process.exit(1);
  }
}

/* ---------------------------------------------------------------- the PIN */

async function pinIsRight(candidate) {
  const [saltHex, expectedHex] = cfg.pinHash.split(":");
  if (!saltHex || !expectedHex) return false;
  const derived = await scryptAsync(candidate, Buffer.from(saltHex, "hex"), 64);
  const expected = Buffer.from(expectedHex, "hex");
  // Lengths must match before timingSafeEqual, and the comparison itself is
  // constant time so a wrong PIN cannot be narrowed down by how long it takes.
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

/* ------------------------------------------------------------- rate limit */

const attempts = new Map(); // ip -> { count, until }

function lockedOut(ip) {
  const row = attempts.get(ip);
  if (!row) return 0;
  if (row.until && Date.now() < row.until) return Math.ceil((row.until - Date.now()) / 60000);
  if (row.until && Date.now() >= row.until) attempts.delete(ip);
  return 0;
}

function recordFailure(ip) {
  const row = attempts.get(ip) || { count: 0, until: 0 };
  row.count += 1;
  if (row.count >= cfg.maxAttempts) {
    row.until = Date.now() + cfg.lockoutMinutes * 60000;
    row.count = 0;
  }
  attempts.set(ip, row);
}

const clearFailures = ip => attempts.delete(ip);

/* --------------------------------------------------------------- sessions */

/** Signed, so the server keeps no session table and a restart does not sign her out. */
function issueSession() {
  const expires = (() => {
    const d = new Date();
    d.setHours(24, 0, 0, 0); // the daily reset she was promised
    return d.getTime();
  })();
  const body = `${expires}.${randomBytes(8).toString("hex")}`;
  const sig = createHmac("sha256", cfg.secret).update(body).digest("hex");
  return { value: `${body}.${sig}`, expires };
}

function sessionIsValid(cookie) {
  if (!cookie) return null;
  const parts = cookie.split(".");
  if (parts.length !== 3) return null;
  const [expires, nonce, sig] = parts;
  const expect = createHmac("sha256", cfg.secret).update(`${expires}.${nonce}`).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  if (Date.now() >= Number(expires)) return null;
  return { expires: Number(expires) };
}

const COOKIE = "auraha_editor";

function readCookie(req) {
  const raw = req.headers.cookie || "";
  for (const bit of raw.split(";")) {
    const [k, ...v] = bit.trim().split("=");
    if (k === COOKIE) return v.join("=");
  }
  return null;
}

/* ------------------------------------------------------- what may be written */

const CONTENT_DIR = "content";
const UPLOAD_DIR = "public/photos/uploads";

/** Nothing outside these two places, and no climbing out of them. */
function allowedPath(p) {
  if (typeof p !== "string" || p.includes("..") || p.startsWith("/") || p.includes("\0")) return false;
  if (p.startsWith(`${CONTENT_DIR}/`) && p.endsWith(".json")) return true;
  if (p.startsWith(`${UPLOAD_DIR}/`) && /\.(jpe?g|png|webp)$/i.test(p)) return true;
  return false;
}

/* ------------------------------------------------------------------- jobs */

const jobs = new Map();

function newJob() {
  const id = randomBytes(8).toString("hex");
  jobs.set(id, { id, state: "running", steps: [], error: null, started: Date.now() });
  // Keep the log around long enough to be read, then let it go.
  setTimeout(() => jobs.delete(id), 10 * 60_000).unref?.();
  return jobs.get(id);
}

const step = (job, text) => {
  job.steps.push({ at: Date.now(), text });
  console.log(`[${job.id}] ${text}`);
};

async function publish(job, files, message) {
  try {
    step(job, `Writing ${files.length} file${files.length === 1 ? "" : "s"}`);
    for (const f of files) {
      const target = path.join(cfg.repo, f.path);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, Buffer.from(f.content, f.encoding === "base64" ? "base64" : "utf8"));
    }

    if (cfg.githubToken) {
      step(job, "Saving a copy to GitHub");
      try {
        await run("git", ["add", "-A"], { cwd: cfg.repo });
        await run("git", ["-c", "user.name=Site editor", "-c", "user.email=editor@aurahasafi.com",
                          "commit", "-m", message], { cwd: cfg.repo });
        await run("git", ["push", "origin", "HEAD:main"], { cwd: cfg.repo, timeout: 60_000 });
      } catch (e) {
        // History is a nice-to-have. Never let it stop her change going live.
        step(job, "GitHub copy skipped — the change is still being published");
        console.warn(`[${job.id}] git step failed:`, e.stderr || e.message);
      }
    }

    step(job, "Rebuilding the site");
    await run("npm", ["run", "build"], { cwd: cfg.repo, timeout: 10 * 60_000, env: { ...process.env, NEXT_PUBLIC_BASE_PATH: "" } });

    const out = path.join(cfg.repo, "out");
    if (!existsSync(path.join(out, "index.html"))) throw new Error("the build produced no index.html");
    const count = (await readdir(out)).length;
    if (count < 5) throw new Error(`the build looks empty (${count} entries)`);

    step(job, "Publishing");
    await run("rsync", ["-a", "--delete", `${out}/`, `${cfg.webroot}/`], { timeout: 5 * 60_000 });

    step(job, "Done");
    job.state = "done";
  } catch (e) {
    job.state = "failed";
    job.error = (e.stderr || e.message || String(e)).toString().slice(-1500);
    console.error(`[${job.id}] failed:`, job.error);
  }
}

/* ------------------------------------------------------------------ http */

const json = (res, code, body) => {
  const text = JSON.stringify(body);
  res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(text);
};

async function body(req, limitBytes = 24 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limitBytes) throw new Error("too large");
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

const clientIp = req =>
  (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress || "unknown";

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const route = url.pathname.replace(/^\/api/, "") || "/";
  const session = sessionIsValid(readCookie(req));

  try {
    if (route === "/session" && req.method === "GET") {
      return json(res, 200, session ? { signedIn: true, expires: session.expires } : { signedIn: false });
    }

    if (route === "/login" && req.method === "POST") {
      const ip = clientIp(req);
      const wait = lockedOut(ip);
      if (wait) return json(res, 429, { error: `Too many wrong tries. Try again in ${wait} minute${wait === 1 ? "" : "s"}.` });

      const { pin } = await body(req, 4096);
      if (typeof pin !== "string" || !pin) return json(res, 400, { error: "Enter your PIN." });

      if (!(await pinIsRight(pin))) {
        recordFailure(ip);
        return json(res, 401, { error: "That PIN is not right." });
      }

      clearFailures(ip);
      const s = issueSession();
      res.setHeader(
        "Set-Cookie",
        `${COOKIE}=${s.value}; HttpOnly; Secure; SameSite=Strict; Path=/; Expires=${new Date(s.expires).toUTCString()}`,
      );
      return json(res, 200, { signedIn: true, expires: s.expires });
    }

    if (route === "/logout" && req.method === "POST") {
      res.setHeader("Set-Cookie", `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`);
      return json(res, 200, { signedIn: false });
    }

    if (!session) return json(res, 401, { error: "Please sign in again." });

    if (route === "/content" && req.method === "GET") {
      const dir = path.join(cfg.repo, CONTENT_DIR);
      const names = (await readdir(dir)).filter(n => n.endsWith(".json"));
      const out = {};
      for (const name of names) {
        out[name.replace(/\.json$/, "")] = JSON.parse(await readFile(path.join(dir, name), "utf8"));
      }
      return json(res, 200, out);
    }

    if (route === "/save" && req.method === "POST") {
      const { files, message } = await body(req);
      if (!Array.isArray(files) || files.length === 0) return json(res, 400, { error: "Nothing to save." });
      if (files.length > 64) return json(res, 400, { error: "Too many files in one save." });
      for (const f of files) {
        if (!allowedPath(f?.path)) return json(res, 400, { error: `Not allowed to write ${f?.path}` });
        if (typeof f.content !== "string") return json(res, 400, { error: "Bad file contents." });
      }
      const job = newJob();
      publish(job, files, typeof message === "string" && message.trim() ? message.trim() : "Update site content");
      return json(res, 202, { job: job.id });
    }

    if (route.startsWith("/job/") && req.method === "GET") {
      const job = jobs.get(route.slice(5));
      if (!job) return json(res, 404, { error: "That job is no longer known." });
      return json(res, 200, job);
    }

    return json(res, 404, { error: "No such endpoint." });
  } catch (e) {
    console.error("request failed:", e);
    return json(res, e.message === "too large" ? 413 : 500, {
      error: e.message === "too large" ? "That was too big to upload at once." : "Something went wrong on the server.",
    });
  }
});

server.listen(cfg.port, cfg.host, () => {
  console.log(`Editor service on http://${cfg.host}:${cfg.port}`);
  console.log(`  repo     ${cfg.repo}`);
  console.log(`  webroot  ${cfg.webroot}`);
  console.log(`  github   ${cfg.githubToken ? "copies will be pushed" : "not configured (publishing still works)"}`);
});
