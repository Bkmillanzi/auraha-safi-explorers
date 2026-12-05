/**
 * The PIN lock on the editor.
 *
 * WHAT THIS DOES AND DOES NOT DO — read before changing it.
 *
 * The site is a static export. Every line of this file is downloadable by
 * anyone, so a PIN cannot protect the website: there is no server to refuse
 * them. What actually protects the site is the GitHub token, because GitHub
 * refuses writes without it.
 *
 * So the PIN protects the TOKEN, not the site. The token is encrypted with a
 * key derived from the PIN and only the ciphertext is stored. Someone who gets
 * hold of the laptop, or of what this browser has saved, holds a blob that is
 * useless without the PIN.
 *
 * That is real, but it is not unbreakable: a short PIN can be ground down
 * offline by someone determined who has copied the storage. The iteration
 * count below makes each guess expensive, and the editor wipes the stored
 * token after enough wrong attempts, which is what stops casual guessing. Say
 * this plainly to anyone who asks rather than calling it "secure".
 */

const VAULT_KEY = "auraha:admin:vault";
const SESSION_KEY = "auraha:admin:session";

/** OWASP's floor for PBKDF2-SHA256. Roughly a second on a phone — fine once a day. */
const ITERATIONS = 310_000;

/** Wrong guesses before the stored token is thrown away. */
export const MAX_ATTEMPTS = 10;

export const MIN_PIN_LENGTH = 4;
export const RECOMMENDED_PIN_LENGTH = 6;

type Vault = {
  v: 1;
  salt: string;
  iv: string;
  data: string;
  attempts: number;
};

const enc = new TextEncoder();
const dec = new TextDecoder();

const toB64 = (buf: ArrayBuffer | Uint8Array) => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
};

const fromB64 = (text: string) => Uint8Array.from(atob(text), c => c.charCodeAt(0));

async function keyFromPin(pin: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: salt as BufferSource, iterations: ITERATIONS, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

function readVault(): Vault | null {
  try {
    const raw = localStorage.getItem(VAULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.v === 1 ? (parsed as Vault) : null;
  } catch {
    return null;
  }
}

function writeVault(vault: Vault) {
  try {
    localStorage.setItem(VAULT_KEY, JSON.stringify(vault));
  } catch {
    /* private browsing — the editor still works, it just forgets */
  }
}

export const hasVault = () => readVault() !== null;

export function attemptsLeft(): number {
  const vault = readVault();
  return vault ? Math.max(0, MAX_ATTEMPTS - vault.attempts) : MAX_ATTEMPTS;
}

export function forget() {
  try {
    localStorage.removeItem(VAULT_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

/** Encrypt the token under the PIN and remember it on this device. */
export async function lock(token: string, pin: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await keyFromPin(pin, salt);
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(token));
  writeVault({ v: 1, salt: toB64(salt), iv: toB64(iv), data: toB64(data), attempts: 0 });
}

export class WrongPin extends Error {
  constructor(readonly remaining: number) {
    super(
      remaining > 0
        ? `That PIN is not right. ${remaining} ${remaining === 1 ? "try" : "tries"} left before this device has to be set up again.`
        : "Too many wrong tries. This device has been cleared — set it up again with the access token.",
    );
    this.name = "WrongPin";
  }
}

/** Recover the token, or throw WrongPin. */
export async function unlock(pin: string): Promise<string> {
  const vault = readVault();
  if (!vault) throw new Error("This device has not been set up yet.");

  try {
    const key = await keyFromPin(pin, fromB64(vault.salt));
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: fromB64(vault.iv) as BufferSource },
      key,
      fromB64(vault.data) as BufferSource,
    );
    // AES-GCM authenticates, so reaching here means the PIN was right.
    writeVault({ ...vault, attempts: 0 });
    return dec.decode(plain);
  } catch {
    const attempts = vault.attempts + 1;
    const remaining = MAX_ATTEMPTS - attempts;
    if (remaining <= 0) {
      forget();
      throw new WrongPin(0);
    }
    writeVault({ ...vault, attempts });
    throw new WrongPin(remaining);
  }
}

/* -------------------------------------------------------------------------- *
 * Staying unlocked for the day
 *
 * The decrypted token is held in sessionStorage with an expiry at the next
 * local midnight, so a reload during the day does not ask again but tomorrow
 * does — and closing the browser ends it either way. It is deliberately NOT in
 * localStorage: that is the copy that stays encrypted.
 * -------------------------------------------------------------------------- */

function nextMidnight(): number {
  const d = new Date();
  d.setHours(24, 0, 0, 0);
  return d.getTime();
}

export function startSession(token: string) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ token, expires: nextMidnight() }));
  } catch {
    /* the editor still works; it just asks again after a reload */
  }
}

export function resumeSession(): string | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { token, expires } = JSON.parse(raw);
    if (!token || typeof expires !== "number" || Date.now() >= expires) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return token as string;
  } catch {
    return null;
  }
}

export function endSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

/** When today's unlock runs out, for telling the person in the interface. */
export function sessionExpiresAt(): Date {
  return new Date(nextMidnight());
}
