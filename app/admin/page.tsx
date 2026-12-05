"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PUBLISH_IS_AUTOMATIC, SAVED_MESSAGE, SECTIONS, type SectionSchema } from "@/lib/adminSchema";
import { FieldInput } from "@/components/admin/Fields";
import Preview from "@/components/admin/Previews";
import type { PreparedImage } from "@/lib/adminImage";
import { checkToken, commitFiles, explain, readFile, REPO_NAME, REPO_OWNER } from "@/lib/github";

const TOKEN_KEY = "auraha:admin:token";

type Draft = Record<string, Record<string, unknown>>;
type Staged = Record<string, { base64: string; path: string; localUrl: string }>;

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);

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
    try {
      const stored = localStorage.getItem(TOKEN_KEY);
      if (stored) connect(stored, true);
    } catch {
      /* private browsing: they just sign in each time */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function connect(candidate: string, quiet = false) {
    setConnecting(true);
    setConnectError(null);
    try {
      const who = await checkToken(candidate);
      if (!who.canWrite) throw new Error("That token can read the site but not change it. It needs Contents: Read and write.");
      setToken(candidate);
      setAccount(who.login);
      try {
        localStorage.setItem(TOKEN_KEY, candidate);
      } catch {
        /* nothing to remember it with; that is fine */
      }
      await loadAll(candidate);
    } catch (e) {
      if (!quiet) setConnectError(explain(e));
      else {
        try {
          localStorage.removeItem(TOKEN_KEY);
        } catch { /* ignore */ }
      }
    } finally {
      setConnecting(false);
    }
  }

  function signOut() {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch { /* ignore */ }
    setToken(null);
    setAccount(null);
    setDraft({});
    setOriginal({});
    setStaged({});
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

      await commitFiles(
        token,
        files,
        `Update ${summary || "site content"}\n\nEdited from /admin.`,
        step => setSaving(step),
      );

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
    return <Connect onConnect={connect} busy={connecting} error={connectError} />;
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
          {dirty && <span className="adm-dirty">{changedSections.length} section{changedSections.length === 1 ? "" : "s"} changed</span>}
          {saving && <span className="adm-note">{saving}…</span>}
          <button type="button" className="adm-btn adm-btn--primary" onClick={save} disabled={!dirty || Boolean(saving)}>
            {saving ? "Saving…" : PUBLISH_IS_AUTOMATIC ? "Save and publish" : "Save"}
          </button>
          <button type="button" className="adm-btn adm-btn--quiet" onClick={signOut}>Sign out</button>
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

/* ------------------------------------------------------------------ connect */

function Connect({
  onConnect,
  busy,
  error,
}: Readonly<{ onConnect: (token: string) => void; busy: boolean; error: string | null }>) {
  const [value, setValue] = useState("");
  const tokenUrl = `https://github.com/settings/personal-access-tokens/new`;

  return (
    <main className="adm-shell adm-centre">
      <div className="adm-connect">
        <h1 className="adm-h1">Site editor</h1>
        <p className="adm-note">
          This is where the wording, the cards and the pictures on aurahasafi.com are changed.
          Saving here publishes to the live site, so everything you change is seen by visitors
          a couple of minutes later.
        </p>

        <ol className="adm-steps">
          <li>
            Open <a href={tokenUrl} target="_blank" rel="noopener noreferrer">GitHub&apos;s token page</a> while
            signed in to the account that owns the site.
          </li>
          <li>Under <b>Repository access</b>, choose <b>Only select repositories</b> and pick <code>{REPO_OWNER}/{REPO_NAME}</code>.</li>
          <li>Under <b>Permissions → Repository permissions</b>, set <b>Contents</b> to <b>Read and write</b>. Nothing else is needed.</li>
          <li>Generate the token, copy it, and paste it below. It stays in this browser and is never sent anywhere except GitHub.</li>
        </ol>

        <form
          onSubmit={e => {
            e.preventDefault();
            if (value.trim()) onConnect(value.trim());
          }}
        >
          <div className="adm-field">
            <label htmlFor="adm-token">Access token</label>
            <input
              id="adm-token"
              type="password"
              autoComplete="off"
              placeholder="github_pat_…"
              value={value}
              onChange={e => setValue(e.target.value)}
            />
          </div>
          {error && <p className="adm-error">{error}</p>}
          <button type="submit" className="adm-btn adm-btn--primary" disabled={busy || !value.trim()}>
            {busy ? "Checking…" : "Open the editor"}
          </button>
        </form>

        <p className="adm-fineprint">
          If this token is ever lost or shared by mistake, delete it on GitHub&apos;s token page and
          make a new one. It can only change this website, nothing else.
        </p>
      </div>
    </main>
  );
}
