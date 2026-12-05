"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PUBLISH_IS_AUTOMATIC, SAVED_MESSAGE, SECTIONS, type SectionSchema } from "@/lib/adminSchema";
import { FieldInput } from "@/components/admin/Fields";
import Preview from "@/components/admin/Previews";
import type { PreparedImage } from "@/lib/adminImage";
import * as api from "@/lib/adminApi";
import { checkToken, commitFiles, explain, readFile } from "@/lib/github";
import {
  endSession,
  forget,
  hasVault,
  lock,
  MIN_PIN_LENGTH,
  RECOMMENDED_PIN_LENGTH,
  resumeSession,
  startSession,
  unlock,
  WrongPin,
} from "@/lib/adminLock";

type Draft = Record<string, Record<string, unknown>>;
type Staged = Record<string, { base64: string; path: string; localUrl: string }>;

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);
  /** "setup" on a new device, "locked" once a token is stored here. */
  const [phase, setPhase] = useState<"starting" | "needsSetup" | "setup" | "locked">("starting");
  /**
   * "server" when the editor service on the VPS answers — she signs in with a
   * PIN and nothing is kept on her device. "github" is the older way, a token
   * sealed in this browser, used when the service is not there.
   */
  const [mode, setMode] = useState<"unknown" | "server" | "github">("unknown");

  const [draft, setDraft] = useState<Draft>({});
  const [original, setOriginal] = useState<Draft>({});
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const [activeRow, setActiveRow] = useState(0);
  const [staged, setStaged] = useState<Staged>({});

  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const section = useMemo(() => SECTIONS.find(s => s.id === activeId) as SectionSchema, [activeId]);

  /* ---------------------------------------------------------------- connect */

  useEffect(() => {
    (async () => {
      if (await api.serverIsAvailable()) {
        setMode("server");
        try {
          const who = await api.session();
          if (who.signedIn) {
            await loadFromServer();
            return;
          }
        } catch {
          /* fall through to the PIN box */
        }
        setPhase("locked");
        return;
      }

      setMode("github");
      const open = resumeSession();
      if (open) {
        connect(open, true);
        return;
      }
      setPhase(hasVault() ? "locked" : "needsSetup");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Content comes from the service, which reads the files it will later write. */
  const loadFromServer = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const all = await api.content();
      setDraft(all);
      setOriginal(structuredClone(all));
      setToken("server");
      setAccount("PIN");
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, []);

  async function connect(candidate: string, quiet = false) {
    setConnecting(true);
    setConnectError(null);
    try {
      const who = await checkToken(candidate);
      if (!who.canWrite) throw new Error("That token can read the site but not change it. It needs Contents: Read and write.");
      setToken(candidate);
      setAccount(who.login);
      startSession(candidate);
      await loadAll(candidate);
    } catch (e) {
      if (!quiet) setConnectError(explain(e));
      else {
        // A stored token that GitHub now refuses is worse than none: it would
        // fail again every time. Make them set the device up afresh.
        endSession();
        setPhase(hasVault() ? "locked" : "needsSetup");
      }
    } finally {
      setConnecting(false);
    }
  }

  /** First run on a device: check the token, then seal it under the PIN. */
  async function setUpDevice(candidate: string, pin: string) {
    setConnecting(true);
    setConnectError(null);
    try {
      const who = await checkToken(candidate);
      if (!who.canWrite) throw new Error("That token can read the site but not change it. It needs Contents: Read and write.");
      await lock(candidate, pin);
      setToken(candidate);
      setAccount(who.login);
      startSession(candidate);
      await loadAll(candidate);
    } catch (e) {
      setConnectError(explain(e));
    } finally {
      setConnecting(false);
    }
  }

  /** Every day after that: the PIN alone. */
  async function unlockDevice(pin: string) {
    setConnecting(true);
    setConnectError(null);
    try {
      if (mode === "server") {
        await api.signIn(pin);
        await loadFromServer();
        return;
      }
      const recovered = await unlock(pin);
      await connect(recovered);
    } catch (e) {
      setConnectError(e instanceof WrongPin ? e.message : explain(e));
      if (e instanceof WrongPin && e.remaining === 0) setPhase("needsSetup");
    } finally {
      setConnecting(false);
    }
  }

  function signOut() {
    if (mode === "server") api.signOut().catch(() => {});
    endSession();
    setToken(null);
    setAccount(null);
    setDraft({});
    setOriginal({});
    setStaged({});
    setPhase(mode === "server" || hasVault() ? "locked" : "needsSetup");
  }

  /** Throw away the stored token so this device starts over. */
  function forgetDevice() {
    if (!confirm("Forget this computer? The editor will need the access token again, not just the PIN.")) return;
    forget();
    signOut();
    setPhase("needsSetup");
  }

  /* ------------------------------------------------------------------ load */

  const loadAll = useCallback(async (activeToken: string) => {
    setLoading(true);
    setLoadError(null);
    try {
      const entries = await Promise.all(
        SECTIONS.map(async s => {
          const text = await readFile(activeToken, `content/${s.id}.json`);
          return [s.id, JSON.parse(text)] as const;
        }),
      );
      const next = Object.fromEntries(entries);
      setDraft(next);
      setOriginal(structuredClone(next));
    } catch (e) {
      setLoadError(explain(e));
    } finally {
      setLoading(false);
    }
  }, []);

  /* ----------------------------------------------------------------- edits */

  const data = draft[activeId];

  const setTop = (key: string, next: unknown) =>
    setDraft(d => ({ ...d, [activeId]: { ...d[activeId], [key]: next } }));

  const setRow = (index: number, key: string, next: unknown) =>
    setDraft(d => {
      const listKey = section.list!.key;
      const rows = [...((d[activeId][listKey] as Record<string, unknown>[]) ?? [])];
      rows[index] = { ...rows[index], [key]: next };
      return { ...d, [activeId]: { ...d[activeId], [listKey]: rows } };
    });

  const mutateRows = (fn: (rows: Record<string, unknown>[]) => Record<string, unknown>[]) =>
    setDraft(d => {
      const listKey = section.list!.key;
      const rows = fn([...((d[activeId][listKey] as Record<string, unknown>[]) ?? [])]);
      return { ...d, [activeId]: { ...d[activeId], [listKey]: rows } };
    });

  const onImage = (image: PreparedImage) =>
    setStaged(s => ({ ...s, [image.src]: { base64: image.base64, path: image.path, localUrl: image.localUrl } }));

  const stagedUrls = useMemo(
    () => Object.fromEntries(Object.entries(staged).map(([src, v]) => [src, v.localUrl])),
    [staged],
  );

  const changedSections = useMemo(
    () => SECTIONS.filter(s => original[s.id] && JSON.stringify(draft[s.id]) !== JSON.stringify(original[s.id])).map(s => s.id),
    [draft, original],
  );
  const dirty = changedSections.length > 0 || Object.keys(staged).length > 0;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => setActiveRow(0), [activeId]);

  /* ------------------------------------------------------------------ save */

  async function save() {
    if (!token || !dirty) return;
    setSaving("Starting");
    setSaveError(null);
    setSaved(null);
    try {
      const files = [
        ...changedSections.map(id => ({
          path: `content/${id}.json`,
          content: JSON.stringify(draft[id], null, 2) + "\n",
        })),
        ...Object.values(staged).map(image => ({
          path: image.path,
          content: image.base64,
          encoding: "base64" as const,
        })),
      ];

      const names = changedSections.map(id => SECTIONS.find(s => s.id === id)?.title ?? id);
      const pictures = Object.keys(staged).length;
      const summary = [names.join(", "), pictures ? `${pictures} picture${pictures === 1 ? "" : "s"}` : null]
        .filter(Boolean)
        .join(" · ");
      const message = `Update ${summary || "site content"}`;

      if (mode === "server") {
        // The service writes, rebuilds and publishes. It answers at once with
        // a job and we follow along, so nothing hangs on a long request.
        const { job } = await api.save(files, message);
        setSaving("Sending");
        await api.waitForPublish(job, text => setSaving(text));
        setOriginal(structuredClone(draft));
        setStaged({});
        setSaved("Published. Your change is on the website now — refresh it to see.");
        return;
      }

      await commitFiles(token, files, `${message}\n\nEdited from /admin.`, step => setSaving(step));

      setOriginal(structuredClone(draft));
      setStaged({});
      setSaved(SAVED_MESSAGE);
    } catch (e) {
      setSaveError(explain(e));
    } finally {
      setSaving(null);
    }
  }

  /* --------------------------------------------------------------- screens */

  if (!token) {
    if (phase === "starting") {
      return (
        <main className="adm-shell adm-centre">
          <p className="adm-note">Just a moment…</p>
        </main>
      );
    }
    if (phase === "locked") {
      return <Unlock onUnlock={unlockDevice} onForget={forgetDevice} busy={connecting} error={connectError} viaServer={mode === "server"} />;
    }
    if (phase === "setup") {
      return <SetUp onSetUp={setUpDevice} busy={connecting} error={connectError} onBack={() => setPhase("needsSetup")} />;
    }
    return <NeedsSetup onBegin={() => setPhase("setup")} />;
  }

  if (loading) {
    return (
      <main className="adm-shell adm-centre">
        <p className="adm-note">Fetching the current contents of the site…</p>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="adm-shell adm-centre">
        <h1 className="adm-h1">Could not load the content</h1>
        <p className="adm-error">{loadError}</p>
        <button type="button" className="adm-btn" onClick={() => token && loadAll(token)}>Try again</button>
      </main>
    );
  }

  const list = section.list;
  const rows = (list ? ((data?.[list.key] as Record<string, unknown>[]) ?? []) : []) as Record<string, unknown>[];
  const row = rows[activeRow];

  return (
    <div className="adm-shell">
      <header className="adm-top">
        <div>
          <strong>Auraha Safi — site editor</strong>
          <span className="adm-sub">signed in as {account}</span>
        </div>
        <div className="adm-top-actions">
          <span className="adm-sub adm-until">unlocked for today</span>
          {dirty && <span className="adm-dirty">{changedSections.length} section{changedSections.length === 1 ? "" : "s"} changed</span>}
          {saving && <span className="adm-note">{saving}…</span>}
          <button type="button" className="adm-btn adm-btn--primary" onClick={save} disabled={!dirty || Boolean(saving)}>
            {saving ? "Saving…" : mode === "server" || PUBLISH_IS_AUTOMATIC ? "Save and publish" : "Save"}
          </button>
          <button type="button" className="adm-btn adm-btn--quiet" onClick={signOut}>Lock</button>
        </div>
      </header>

      {saved && <p className="adm-banner adm-banner--ok">{saved}</p>}
      {saveError && <p className="adm-banner adm-banner--bad">{saveError}</p>}

      <div className="adm-body">
        <nav className="adm-nav" aria-label="Sections">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              type="button"
              className={`adm-nav-item${s.id === activeId ? " is-active" : ""}`}
              onClick={() => setActiveId(s.id)}
            >
              <span>{s.title}</span>
              {changedSections.includes(s.id) && <i className="adm-dot" aria-label="changed" />}
            </button>
          ))}
          <Link href="/" className="adm-nav-item adm-nav-item--link">← Back to the site</Link>
        </nav>

        <main className="adm-main">
          <div className="adm-head">
            <h1 className="adm-h1">{section.title}</h1>
            <p className="adm-note">{section.blurb}</p>
            <p className="adm-where">{section.where}</p>
          </div>

          <section className="adm-panel">
            {section.fields.map(field => (
              <FieldInput
                key={field.key}
                field={field}
                value={data ?? {}}
                onChange={setTop}
                onImage={onImage}
                staged={stagedUrls}
              />
            ))}
          </section>

          {list && (
            <section className="adm-panel">
              <div className="adm-panel-head">
                <h2 className="adm-h2">{list.label}</h2>
                <button
                  type="button"
                  className="adm-btn"
                  onClick={() => {
                    mutateRows(r => [...r, structuredClone(list.blank)]);
                    setActiveRow(rows.length);
                  }}
                >
                  {list.addLabel}
                </button>
              </div>

              <div className="adm-rows">
                {rows.map((r, i) => (
                  <div key={`${list.key}-${i}`} className={`adm-row${i === activeRow ? " is-active" : ""}`}>
                    <button type="button" className="adm-row-title" onClick={() => setActiveRow(i)}>
                      <span className="adm-row-num">{String(i + 1).padStart(2, "0")}</span>
                      {String(r[list.titleKey] ?? "Untitled")}
                    </button>
                    <div className="adm-row-actions">
                      <button type="button" disabled={i === 0} aria-label="Move up"
                        onClick={() => { mutateRows(x => { [x[i - 1], x[i]] = [x[i], x[i - 1]]; return x; }); setActiveRow(i - 1); }}>↑</button>
                      <button type="button" disabled={i === rows.length - 1} aria-label="Move down"
                        onClick={() => { mutateRows(x => { [x[i + 1], x[i]] = [x[i], x[i + 1]]; return x; }); setActiveRow(i + 1); }}>↓</button>
                      <button type="button" aria-label="Delete"
                        onClick={() => {
                          if (!confirm(`Remove “${String(r[list.titleKey] ?? "this")}” from the site?`)) return;
                          mutateRows(x => x.filter((_, j) => j !== i));
                          setActiveRow(a => Math.max(0, a - (i <= a ? 1 : 0)));
                        }}>✕</button>
                    </div>
                  </div>
                ))}
                {rows.length === 0 && <p className="adm-note">Nothing here yet.</p>}
              </div>

              {row && (
                <div className="adm-editor">
                  <div className="adm-editor-fields">
                    {list.fields.map(field => (
                      <FieldInput
                        key={field.key}
                        field={field}
                        value={row}
                        onChange={(key, next) => setRow(activeRow, key, next)}
                        onImage={onImage}
                        staged={stagedUrls}
                      />
                    ))}
                  </div>
                  {list.preview !== "none" && (
                    <aside className="adm-preview">
                      <p className="adm-preview-label">On the site</p>
                      <Preview kind={list.preview} row={row} staged={stagedUrls} />
                    </aside>
                  )}
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- the two doors */

/** First time on this computer: the token, sealed under a PIN. */
function SetUp({
  onSetUp,
  busy,
  error,
  onBack,
}: Readonly<{ onSetUp: (token: string, pin: string) => void; busy: boolean; error: string | null; onBack: () => void }>) {
  const [tokenValue, setTokenValue] = useState("");
  const [pin, setPin] = useState("");
  const [again, setAgain] = useState("");

  const mismatch = again.length > 0 && pin !== again;
  const tooShort = pin.length > 0 && pin.length < MIN_PIN_LENGTH;
  const ready = tokenValue.trim() && pin.length >= MIN_PIN_LENGTH && pin === again;

  return (
    <main className="adm-shell adm-centre">
      <div className="adm-connect">
        <h1 className="adm-h1">Set up this computer</h1>
        <p className="adm-note">
          For whoever looks after the website. Do this once on the owner&apos;s computer
          and they will only ever see the PIN box from then on.
        </p>

        <form
          onSubmit={e => {
            e.preventDefault();
            if (ready) onSetUp(tokenValue.trim(), pin);
          }}
        >
          <div className="adm-field">
            <label htmlFor="adm-token">Access token</label>
            <input
              id="adm-token"
              type="password"
              autoComplete="off"
              placeholder="github_pat_…"
              value={tokenValue}
              onChange={e => setTokenValue(e.target.value)}
            />
            <p className="adm-help">
              From whoever looks after the website. It is stored on this computer only,
              scrambled so that it is unreadable without the PIN.
            </p>
          </div>

          <div className="adm-field adm-field--narrow">
            <label htmlFor="adm-pin">Choose a PIN</label>
            <input
              id="adm-pin"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={pin}
              onChange={e => setPin(e.target.value)}
            />
            <p className="adm-help">
              {RECOMMENDED_PIN_LENGTH} digits or more. If one was given to you, use that.
            </p>
            {tooShort && <p className="adm-error">At least {MIN_PIN_LENGTH} digits.</p>}
          </div>

          <div className="adm-field adm-field--narrow">
            <label htmlFor="adm-pin2">PIN again</label>
            <input
              id="adm-pin2"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={again}
              onChange={e => setAgain(e.target.value)}
            />
            {mismatch && <p className="adm-error">The two PINs are different.</p>}
          </div>

          {error && <p className="adm-error">{error}</p>}
          <button type="submit" className="adm-btn adm-btn--primary" disabled={busy || !ready}>
            {busy ? "Checking…" : "Remember this device"}
          </button>
        </form>

        <p className="adm-fineprint">
          <button type="button" className="adm-linkish" onClick={onBack}>← Back</button>
          <br />
          <br />
          The PIN keeps the token safe on this computer. It is not a password for the
          website itself — to stop someone editing the site, delete the token on
          GitHub rather than changing the PIN.
        </p>
      </div>
    </main>
  );
}

/** What the owner sees if she lands here before her computer is set up. */
function NeedsSetup({ onBegin }: Readonly<{ onBegin: () => void }>) {
  return (
    <main className="adm-shell adm-centre">
      <div className="adm-connect adm-connect--narrow">
        <h1 className="adm-h1">Site editor</h1>
        <p className="adm-note">
          This computer has not been set up for editing yet. Ask whoever looks after
          the website to set it up once — after that you will just be asked for your
          PIN, and nothing else.
        </p>
        <p className="adm-fineprint">
          <button type="button" className="adm-linkish" onClick={onBegin}>
            I look after the website
          </button>
        </p>
      </div>
    </main>
  );
}

/** Every day after that. */
function Unlock({
  onUnlock,
  onForget,
  busy,
  error,
  viaServer,
}: Readonly<{
  onUnlock: (pin: string) => void;
  onForget: () => void;
  busy: boolean;
  error: string | null;
  viaServer: boolean;
}>) {
  const [pin, setPin] = useState("");

  return (
    <main className="adm-shell adm-centre">
      <div className="adm-connect adm-connect--narrow">
        <h1 className="adm-h1">Site editor</h1>
        <p className="adm-note">Enter your PIN to open the editor.</p>

        <form
          onSubmit={e => {
            e.preventDefault();
            if (pin) onUnlock(pin);
          }}
        >
          <div className="adm-field adm-field--narrow">
            <label htmlFor="adm-unlock">PIN</label>
            <input
              id="adm-unlock"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              autoFocus
              value={pin}
              onChange={e => setPin(e.target.value)}
            />
          </div>
          {error && <p className="adm-error">{error}</p>}
          <button type="submit" className="adm-btn adm-btn--primary" disabled={busy || !pin}>
            {busy ? "Unlocking…" : "Open the editor"}
          </button>
        </form>

        <p className="adm-fineprint">
          Forgotten your PIN? It cannot be looked up — ask whoever looks after the
          website for a new one.
          {!viaServer && (
            <>
              <br />
              <br />
              <button type="button" className="adm-linkish" onClick={onForget}>
                Start this computer over
              </button>
            </>
          )}
        </p>
      </div>
    </main>
  );
}
