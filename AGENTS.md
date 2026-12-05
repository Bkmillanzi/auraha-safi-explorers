# Agent guide — deploying this site

Auraha Safi Explorers is a **Next.js static export**. There is no server, no
API, no database. `npm run build` writes a folder of plain files to `out/`, and
deploying means copying that folder somewhere.

The site is live in **two** places. They are built differently. Mixing them up
is the single most common way to break this site, so read the basePath rule
before you deploy anything.

| Target | URL | How it deploys | Who triggers it |
| --- | --- | --- | --- |
| **The real site** | https://aurahasafi.com | `rsync` from your machine | you, manually |
| GitHub Pages | https://bkmillanzi.github.io/auraha-safi-explorers/ | `.github/workflows/deploy.yml` | automatic on every push to `main` |

---

## The basePath rule — read this first

`next.config.ts` reads an environment variable:

```ts
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
```

* **Unset** → links and assets are root-relative (`/logo.png`). Correct for **aurahasafi.com**.
* **`/auraha-safi-explorers`** → everything is prefixed. Correct for **GitHub Pages**, which serves from a sub-path.

So:

> **A build made for one target is broken on the other.** Deploy a Pages build
> to the domain and every image, stylesheet and script 404s. This is what
> caused the "the logo is broken" bug.

A plain local `npm run build` has the variable unset, which is what the domain
needs. **Never set `NEXT_PUBLIC_BASE_PATH` when building for aurahasafi.com**,
and never copy the Pages artifact to the VPS. Only the GitHub Actions workflow
sets it.

### A related trap when writing code

`images: { unoptimized: true }` makes `next/image` emit `src` **verbatim** — it
does *not* prepend `basePath`. Any new image path must go through the helper:

```tsx
import { asset } from "@/lib/basePath";

<img src={asset("/safari.jpg")} />   // correct on both targets
<img src="/safari.jpg" />            // breaks on GitHub Pages
```

---

## Deploying to aurahasafi.com

Run everything from the project root: `~/Documents/apps/auraha-safi-explorers`.

**One change since the editor at `/admin` exists.** The client's edits commit
to GitHub, not to this machine, so `out/` can be behind what they saved. Pull
before you build, or you will publish an older site over their change:

```bash
git pull && npm run build
```

Then the usual rsync. `npm run deploy` does the pull, the build, the checks
below and the upload in one go, but it is a convenience, not a replacement —
the steps below are still the deploy.

### 1. Build

```bash
npm run build
```

Do not continue unless this prints `✓ Compiled successfully` and generates the
static pages. A failed build leaves a **stale or partial `out/`**, and step 3
deletes whatever is on the server that is not in `out/`.

### 2. Check the build before you ship it

```bash
test -s out/index.html && find out -type f | wc -l && du -sh out
```

Expect `out/index.html` to exist and roughly **50 files / ~10 MB**. If the
count is near zero, stop — `rsync --delete` would wipe the live site.

Confirm you did not accidentally build for Pages:

```bash
grep -c '"/auraha-safi-explorers/' out/index.html
```

This must print `0`. Anything else means `NEXT_PUBLIC_BASE_PATH` leaked into
your shell; unset it and rebuild.

**Do not chain that check into the rsync with `&&`.** `grep -c` exits 1 when
it counts zero matches, so `grep -c ... && rsync ...` prints a reassuring `0`
and then silently skips the upload. This has already caused one "deployed"
site that was still serving the previous build. Capture it instead:

```bash
leaks=$(grep -c '"/auraha-safi-explorers/' out/index.html || true); [ "$leaks" = "0" ] || exit 1
```

### 3. Upload

```bash
rsync -avz --delete out/ root@aurahasafi.com:/var/www/aurahasafi.com/
```

Note the details — they matter:

* **The trailing slash on `out/`** copies the *contents* of the folder. Without
  it you get `/var/www/aurahasafi.com/out/` and the site 404s.
* **`--delete`** removes server files that no longer exist in `out/`. This is
  what keeps renamed chunks from piling up, and it is also why steps 1 and 2
  are not optional.
* Run it **from your Mac**, not on the VPS. Running it on the server points
  `out/` at a path that does not exist there; rsync then aborts before
  transferring, which is harmless but does nothing.

**Add `--no-owner --no-group`.** Without them, rsync running as root stamps
your Mac's user id (501) onto the web root, and the editor service — which
runs as `auraha` — can no longer publish. That is how the directory came to be
owned by `UNKNOWN:staff` before the service existed:

```bash
rsync -avz --delete --no-owner --no-group out/ root@aurahasafi.com:/var/www/aurahasafi.com/
```

**And take her edits first.** She edits through the service, which writes into
`/srv/auraha-site`. While `GITHUB_TOKEN` is unset over there, those edits exist
nowhere else, so deploying without collecting them publishes an older site over
her work:

```bash
rsync -az root@varlecon.com:/srv/auraha-site/content/ ./content/
```

`npm run deploy` does both of these for you.

Both hostnames reach the same machine, so if `aurahasafi.com` ever stops
resolving to it again, rsync to the box's own name instead and the site still
updates:

```bash
rsync -avz --delete out/ root@varlecon.com:/var/www/aurahasafi.com/
```

If SSH refuses with `Permission denied (publickey,password)`, the key has a
passphrase and the agent is empty:

```bash
ssh-add
```

### 4. Verify it is actually live

```bash
curl -sI https://aurahasafi.com | head -1
curl -s https://aurahasafi.com | grep -o '<title>[^<]*</title>'
```

Then check whatever you changed is really there, for example:

```bash
curl -s https://aurahasafi.com | grep -c 'Plan My Safari'
```

Compare sizes rather than trusting a 200 — a stale file answers just as
cheerfully as a fresh one:

```bash
wc -c < out/accommodation.html; curl -s https://aurahasafi.com/accommodation | wc -c
```

Browsers cache hard. When something looks unchanged, re-check with a
cache-buster (`https://aurahasafi.com/?v=2`) before concluding the deploy
failed — this has caused a false alarm before.

---

## Deploying to GitHub Pages

Nothing to do. `.github/workflows/deploy.yml` runs on every push to `main`,
builds with `NEXT_PUBLIC_BASE_PATH: "/auraha-safi-explorers"`, and publishes.

**Be aware that pushing to `main` publishes to the internet.** If you are
pushing work that is not meant to be public yet, push a branch instead.

Pages and the domain drift apart whenever you push without rsyncing, or rsync
without pushing. Keep them in step, or decide to retire one.

---

## The server

A Contabo VPS at `varlecon.com` / `aurahasafi.com`, which also hosts other
things. **Do not restart Docker, change unrelated nginx vhosts, or reboot
without asking** — mailcow lives on this box.

| What | Where |
| --- | --- |
| This site's files | `/var/www/aurahasafi.com/` |
| This site's nginx vhost | `/etc/nginx/sites-available/aurahasafi.com` |
| TLS | Let's Encrypt via `certbot --nginx`, auto-renewing |
| Also on the box | `varlecon.com`, and mailcow behind nginx on `127.0.0.1:8080` / `8443` |

The vhost already handles extensionless URLs produced by the static export:

```nginx
location / { try_files $uri $uri.html $uri/ =404; }
error_page 404 /404.html;
```

You should not need to touch nginx to deploy. If you do change it:

```bash
nginx -t && systemctl reload nginx
```

Known wart: there are **duplicate `server_name varlecon.com` blocks**, and
nginx silently ignores one. Unrelated to this site, but do not be surprised.

---

## Feature switches

`lib/features.ts` holds visibility switches. Sections are **hidden, not
deleted** — the component stays in `components/`. Flip a switch to `true` and
it returns.

```ts
export const SHOW_TRIP_PLANNER = true;   // "Plan My Safari", the primary CTA
export const SHOW_DESTINATIONS = false;  // hidden 16 Nov 2026 at the client's request
```

When you hide a section, **repoint or remove every link into it**, or those
anchors become buttons that do nothing. `inquiryLink()` and `destinationsHref`
in the same file exist for exactly this.

`inquiryLinkPlain` is the variant without `onClick`, for **Server Components**.
`Footer.tsx` is one; React refuses to pass event handlers across that boundary
and the build fails with *"Event handlers cannot be passed to Client Component
props"* if you use the wrong one.

---

## Restoring an earlier design

```bash
git tag -n1                              # list design snapshots
git checkout design-2026-11-16-full      # the full site before anything was hidden
```

`backup/design-2026-11-16-full` is the same snapshot as a branch.

---

## Known issues

* **`out/freepik__...png` is 7.3 MB** — a 2688×1536 hero PNG, about 75% of the
  whole site's weight. Every visitor downloads it. Converting it to WebP is the
  largest available performance win and has not been done.
* `logo.png` is 5456×3360, far larger than it renders.
* The contact form does **not** post anywhere — it cannot, on a static export.
  It composes a message and hands it to WhatsApp. If you ever add a real
  backend, do not reintroduce a form that silently discards enquiries while
  telling the visitor they were received.

---

## Pages and routing

The site is no longer a single page with hash anchors. Every section also has a
real route, because `/#faqs` reads as a template and `/faqs` reads as a site:

| Route | Built file | What it shows |
| --- | --- | --- |
| `/` | `out/index.html` | the full one-page tour, each block ending in an "Explore all …" button |
| `/tanzania` | `out/tanzania.html` | about Tanzania, plus why travel with us |
| `/safari-packages` | `out/safari-packages.html` | the package carousel and day trips |
| `/safari-styles` | `out/safari-styles.html` | lodge and camp styles |
| `/experiences` | `out/experiences.html` | day trips and short experiences |
| `/why-us` | `out/why-us.html` | standards, fleet, crews, the numbers |
| `/stories` | `out/stories.html` | traveller stories |
| `/faqs` | `out/faqs.html` | the numbered accordion |
| `/plan` | `out/plan.html` | the trip planner (the primary call to action) |
| `/accommodation` | `out/accommodation.html` | the camps and lodges we book, by region |
| `/destinations` | `out/destinations.html` | behind `SHOW_DESTINATIONS`; 404s while off |

`output: "export"` writes `faqs.html`, not `faqs/index.html`, and **the nginx
vhost already resolves that** — `try_files $uri $uri.html $uri/ =404` picks up
the `.html`. GitHub Pages serves extensionless URLs the same way. Do not add
`trailingSlash` to `next.config.ts`; it would change every URL to `/faqs/`.

`lib/features.ts` exports `ROUTES`. The navigation, the footer and every call
to action read from it — add a page there, not as a literal string.

Sections are shared between the home page and their own page, so each one takes
`hideHeading` (the page banner already carries the title) and `moreHref` /
`moreLabel` (the home page's "Explore all …" button).

## Photography

`public/photos/` holds the client's own photographs, resized to 1600px and
re-encoded at quality 68 (`sips -Z 1600 -s format jpeg -s formatOptions 68`).
They are theirs to use. Reference them through `asset()` like any other local
image.

The twelve camps and lodges on `/accommodation` have no photographs yet, so
their cards draw a monogram panel. `public/photos/stays/README.md` explains how
to add a real picture. Never substitute a stock or wildlife image for a named
third-party property.

Three images are still stock, all of them coast shots we have no replacement
for: the Zanzibar day trip, the Zanzibar destination card and the Zanzibar
traveller story. Swap them the moment the client sends coast photography.

## A note on aurahasafi.com DNS

On 28 Nov 2026 `aurahasafi.com` briefly resolved to `18.236.27.87` and
`44.232.4.155` — AWS parking addresses rather than the Contabo VPS at
`207.180.251.63` — and the domain served nothing. It was put back the same
day. If rsync starts timing out again, check `dig +short aurahasafi.com`
before assuming the server is down; `varlecon.com` on the same box is a quick
second opinion.

---

## The content lives in `content/`, not in the components

Every word, card, price and picture path on the site is in `content/*.json`.
The components import it; none of it is hardcoded any more. `content/types.ts`
is the compiler's view of those files and `lib/adminSchema.ts` is the editor's
— **a new field has to be added in both** or it will either not typecheck or
not be editable.

Editing the JSON by hand is still perfectly fine. It is the same file the
editor writes.

## The editor at `/admin`

The client changes the site themselves at `/admin`. It is a static page like
any other; what makes it work is a GitHub fine-grained token the client pastes
once, which lives in their browser's localStorage and never goes anywhere but
api.github.com. There is no server and no session.

Saving writes every changed file in **one** commit through the git data API
(blobs → tree → commit → move the ref). That matters: the simpler contents API
is one commit per file, so a save touching four sections would trigger four
deploys.

`docs/editing-the-site.md` is the guide written for the client. Point them at
that, not at this file.

The page is reachable by anyone who knows the address — unavoidable on a static
export — but nothing can be changed without a token, and it carries
`robots: noindex`. Do not add a link to it from the site.

Pictures uploaded through the editor are scaled to 1600px and re-encoded as
JPEG in the browser before they are committed, so they need no further
processing. They land in `public/photos/uploads/`.

## CI now deploys to both targets

`.github/workflows/deploy.yml` has a third job that builds **again, without
`NEXT_PUBLIC_BASE_PATH`**, and rsyncs that to aurahasafi.com. The two builds
are deliberately separate; copying the Pages artifact to the domain is the bug
this guide opens with.

That job needs a repository secret, `DEPLOY_SSH_KEY`: the private half of an
SSH key whose public half is in `/root/.ssh/authorized_keys` on the VPS.
Without the secret the job prints a notice and skips, so CI stays green.

The key is `~/.ssh/auraha_deploy` on the developer's Mac, generated
5 Dec 2026, no passphrase, comment `github-actions-deploy@aurahasafi`.
**It is root on a box that also runs mailcow.** If it is ever exposed, delete
that line from `/root/.ssh/authorized_keys` before anything else, then
generate a new pair and replace the secret.

It connects to **varlecon.com**, not aurahasafi.com. Same machine, but the
public domain is managed elsewhere and spent part of 28 Nov 2026 pointing at
AWS parking addresses; a deploy should not stop working because the site's DNS
does. The job still *verifies* against https://aurahasafi.com afterwards.

It connects as **root**, the same as the manual deploy. A confined `deploy`
user owning only `/var/www/aurahasafi.com` would be safer and the workflow
needs one line changed to use one; it was weighed and set aside in favour of
matching the existing practice.

Once the key is in place, client edits reach the domain by themselves and the
manual rsync becomes a fallback rather than the only route.

## The PIN on `/admin`

The client types a PIN, not a token. `lib/adminLock.ts` encrypts the token
with a key derived from the PIN (PBKDF2-SHA256, 310k iterations) and keeps
only the ciphertext in localStorage; the decrypted token lives in
sessionStorage with an expiry at the next local midnight, which is what makes
it ask again each day. Ten wrong PINs wipes the stored token.

Be accurate about what this is. The site is a static export, so a PIN cannot
protect the *site* — the page's own source is public. It protects the *token*
on that device. The thing that actually stops someone editing the site is the
token, and the way to revoke access is to delete it at
https://github.com/settings/tokens, not to change the PIN.

The encrypted token is deliberately **not** published with the site. A
6-digit PIN over a publicly downloadable ciphertext is a few GPU-hours from a
repository write token, so it has to be installed per device.

`npm run admin:pin` prints a PIN and the message to send the client.

**You do the setup, not the client.** `/admin` on an unprepared computer shows
a plain "ask whoever looks after the website" screen; the token form is behind
a quiet "I look after the website" link. Open `/admin` on the owner's own
computer, paste the token, set the PIN, press Remember this device — she never
sees a token at all. It is per browser, so a laptop and a phone are two
setups.

If she ever needs to edit from anywhere, on any device, without a setup step,
that needs a save endpoint on the VPS: a PIN checked server-side instead of a
token held client-side. The content is plain JSON, so it is a contained change
— but it is a server to write and secure, which is the trade being made by not
doing it.

## The editor service on the VPS

`server/` holds a small zero-dependency Node service that runs on the VPS. It
is what lets the owner sign in with a PIN alone: the PIN is checked server
side, which the static site could never do. `server/README.md` is the install.

With it running, `/admin` detects it (`GET /api/session`) and switches: PIN
sign-in, content read from the server's checkout, and Save writes, rebuilds and
publishes in about a minute. Without it, `/admin` falls back to the GitHub
token sealed in the browser, so both ways keep working and local development
needs no server.

Things worth knowing before changing it:

- It runs as **`auraha`, not root**, with a systemd sandbox that gives it
  `/srv/auraha-site` and `/var/www/aurahasafi.com` and nothing else. It is the
  only thing on that box listening for the public, and the box runs mailcow.
- It will only write `content/*.json` and `public/photos/uploads/*`. Paths are
  checked against that list; `..` and absolute paths are refused.
- Saving returns a job id immediately and the editor polls. Do not make it
  synchronous — nginx would time out mid-build.
- Sessions are signed cookies, HttpOnly + Secure + SameSite=Strict, expiring at
  local midnight. There is no session table, so a restart does not sign her
  out. Changing `SESSION_SECRET` does, which is the panic button.
- Five wrong PINs locks that address out for fifteen minutes.
- `GITHUB_TOKEN` is optional. Set, every save is also a commit pushed to
  GitHub, which is the undo history. Unset, publishing still works and her
  edits live only in `/srv/auraha-site` — **so pull or copy them before you
  rsync over the site**, or you will overwrite her work.

`npm run server:pin` makes her PIN and the two `.env` lines.

Installed 5 Dec 2026. Her current PIN is on the box at `/root/auraha-pin.txt`
(mode 600) — it was generated there so that it never passed through a chat log
or a terminal transcript. `GITHUB_TOKEN` is deliberately empty for now, which
means no undo history and the "take her edits first" rule above applies.
