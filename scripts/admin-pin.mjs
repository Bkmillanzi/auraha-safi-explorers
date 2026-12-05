/**
 * Print a PIN for the site editor, and the message to send the client.
 *
 *   npm run admin:pin
 *
 * The PIN is chosen here rather than by the client so that you decide it and
 * can say what it is. It is not stored anywhere by this script — it exists in
 * the client's browser only, as the key their access token is encrypted under.
 * Run it again whenever you want a different one; changing it means setting
 * their browser up once more.
 *
 * To take access away entirely, do not change the PIN — delete the token at
 * https://github.com/settings/tokens. That works instantly, from anywhere, and
 * does not depend on their browser cooperating.
 */

import { randomInt } from "node:crypto";

const digits = Number(process.argv[2] ?? 6);
if (!Number.isInteger(digits) || digits < 4 || digits > 12) {
  console.error("Usage: npm run admin:pin [digits]   (4 to 12, default 6)");
  process.exit(1);
}

// randomInt is drawn from the system CSPRNG, not Math.random
const pin = Array.from({ length: digits }, () => randomInt(0, 10)).join("");

const line = "─".repeat(46);
console.log(`
${line}
  PIN for the site editor:   ${pin}
${line}

  Setting it up on their computer, once:

    1. Open  https://aurahasafi.com/admin
    2. Paste the GitHub access token
    3. Enter this PIN twice
    4. Press "Remember this device"

  After that they only ever type the PIN, and it asks
  again each new day.

  To send them:

    The website editor is at aurahasafi.com/admin
    Your PIN is ${pin}
    It will ask for it again each day.

${line}
`);
