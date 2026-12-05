# The editor service

This is what lets the owner sign in with a PIN and nothing else. It runs on the
VPS, checks the PIN server-side, writes the content files, rebuilds the site
and publishes it.

It exists because the website itself is a static export. There is no server in
the site, so there was nowhere to check a PIN — which is why the earlier
version needed an access token on her computer. This replaces that.

It has **no dependencies**. Node builtins only. Nothing to `npm install`, no
supply chain, nothing to patch but Node. It listens on `127.0.0.1` and nginx
proxies `/api/` to it.

---

## Installing it, once

Run these on the VPS as root. About ten minutes.

### 1. Node

```bash
node --version || curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt-get install -y nodejs
```

### 2. A user for it, and a checkout

Not root. This is the only thing on the box listening to the internet, and the
box also runs mailcow.

```bash
adduser --system --group --home /srv/auraha-site auraha
git clone https://github.com/Bkmillanzi/auraha-safi-explorers.git /srv/auraha-site
cd /srv/auraha-site && npm ci
chown -R auraha:auraha /srv/auraha-site /var/www/aurahasafi.com
```

### 3. Its settings

On your Mac, `npm run server:pin` prints her PIN and two lines. Then on the VPS:

```bash
cp /srv/auraha-site/server/env.example /srv/auraha-site/server/.env && chmod 600 /srv/auraha-site/server/.env && chown auraha:auraha /srv/auraha-site/server/.env && nano /srv/auraha-site/server/.env
```

Paste in `ADMIN_PIN_HASH` and `SESSION_SECRET`. `GITHUB_TOKEN` is optional and
buys you the undo history.

### 4. Run it

```bash
cp /srv/auraha-site/server/auraha-editor.service /etc/systemd/system/ && systemctl daemon-reload && systemctl enable --now auraha-editor && systemctl status auraha-editor --no-pager
```

### 5. Let nginx through to it

Paste the contents of `server/nginx-api.conf` into the `server { }` block for
aurahasafi.com, above the existing `location /`.

```bash
nginx -t && systemctl reload nginx
```

### 6. Check

```bash
curl -s https://aurahasafi.com/api/session
```

`{"signedIn":false}` means it is working. Then open
`https://aurahasafi.com/admin`, which should now ask for a PIN and nothing else.

---

## Afterwards

| Task | How |
| --- | --- |
| Change her PIN | `npm run server:pin` on your Mac, replace both lines in `.env`, `systemctl restart auraha-editor` |
| Sign her out everywhere, now | Change `SESSION_SECRET` and restart |
| Stop all editing | `systemctl stop auraha-editor`. The website stays up; only the editor goes away |
| See what it is doing | `journalctl -u auraha-editor -f` |
| Clear a wrong-PIN lockout now | `systemctl restart auraha-editor` — the counter is in memory |
| Undo a bad edit | `cd /srv/auraha-site && git log` — if `GITHUB_TOKEN` is set, every save is a commit |

## The wrong-PIN lockout

Eight wrong tries from one address and that address waits fifteen minutes.
Two things to know about it:

- It counts **per IP address**, and everyone behind one office router or phone
  shares an address. Testing the login with a wrong PIN from your own machine
  uses up her tries.
- Once locked out, even the right PIN is refused until the wait is over. The
  message says so, but it reads like the PIN is wrong when it is not.

`systemctl restart auraha-editor` clears it immediately.

## What it will and will not write

Only `content/*.json` and `public/photos/uploads/*`. Paths are checked against
that list before anything is written, and `..` is refused outright. It cannot
be made to write anywhere else by a crafted request.

## Deploying your own changes

Unchanged — build on your Mac and rsync, as in AGENTS.md. The only thing to
remember is that the server's checkout at `/srv/auraha-site` has her edits in
it, so pull before you build:

```bash
git pull && npm run build && rsync -avz --delete out/ root@aurahasafi.com:/var/www/aurahasafi.com/
```

If `GITHUB_TOKEN` is not set, her edits live only on the server. In that case
take a copy before you rsync over them:

```bash
rsync -avz root@aurahasafi.com:/srv/auraha-site/content/ ./content/
```
