/**
 * Make the owner's PIN, and the lines to put in the server's .env.
 *
 *   npm run server:pin
 *
 * The PIN itself is never stored anywhere — only a scrypt hash of it goes on
 * the server, so even root reading .env cannot work out what she types. Write
 * the PIN down somewhere safe when this prints it, because this is the only
 * time you will see it. Lost it? Run this again and replace the two lines.
 */

import { randomBytes, randomInt, scryptSync } from "node:crypto";

const digits = Number(process.argv[2] ?? 6);
if (!Number.isInteger(digits) || digits < 4 || digits > 12) {
  console.error("Usage: npm run server:pin [digits]   (4 to 12, default 6)");
  process.exit(1);
}

const pin = Array.from({ length: digits }, () => randomInt(0, 10)).join("");
const salt = randomBytes(16);
const hash = scryptSync(pin, salt, 64);
const secret = randomBytes(32).toString("hex");

const rule = "─".repeat(58);
console.log(`
${rule}
  Her PIN:   ${pin}
${rule}

  Put these two lines in /srv/auraha-site/server/.env on the VPS
  (replace them if they are already there), then restart it:

ADMIN_PIN_HASH=${salt.toString("hex")}:${hash.toString("hex")}
SESSION_SECRET=${secret}

      sudo systemctl restart auraha-editor

  To send her:

      The website editor is at https://aurahasafi.com/admin
      Your PIN is ${pin}
      It asks again each day. Works on any computer or phone.

${rule}
  Note: changing SESSION_SECRET signs her out everywhere, which is
  the quickest way to end a session you are unsure about.
${rule}
`);
