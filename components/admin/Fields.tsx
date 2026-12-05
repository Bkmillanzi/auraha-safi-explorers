"use client";

import { useId, useRef, useState } from "react";
import type { Field } from "@/lib/adminSchema";
import { asset } from "@/lib/basePath";
import { prepareImage, type PreparedImage } from "@/lib/adminImage";

type Value = Record<string, unknown>;

export type FieldProps = {
  field: Field;
  value: Value;
  onChange: (key: string, next: unknown) => void;
  /** Hands a prepared picture up to the page so it can be committed with the rest. */
  onImage: (image: PreparedImage) => void;
  /** Pictures chosen in this session, not yet saved, keyed by their site path. */
  staged: Record<string, string>;
};

function Help({ text }: Readonly<{ text?: string }>) {
  if (!text) return null;
  return <p className="adm-help">{text}</p>;
}

export function FieldInput({ field, value, onChange, onImage, staged }: Readonly<FieldProps>) {
  const id = useId();
  const raw = value[field.key];

  switch (field.kind) {
    case "text":
      return (
        <div className="adm-field">
          <label htmlFor={id}>{field.label}</label>
          <input
            id={id}
            type="text"
            value={(raw as string) ?? ""}
            placeholder={field.placeholder}
            onChange={e => onChange(field.key, e.target.value)}
          />
          <Help text={field.help} />
        </div>
      );

    case "textarea":
      return (
        <div className="adm-field">
          <label htmlFor={id}>{field.label}</label>
          <textarea
            id={id}
            rows={field.rows ?? 4}
            value={(raw as string) ?? ""}
            onChange={e => onChange(field.key, e.target.value)}
          />
          <Help text={field.help} />
        </div>
      );

    case "number":
      return (
        <div className="adm-field adm-field--narrow">
          <label htmlFor={id}>{field.label}</label>
          <input
            id={id}
            type="number"
            value={Number(raw ?? 0)}
            onChange={e => onChange(field.key, Number(e.target.value))}
          />
          <Help text={field.help} />
        </div>
      );

    case "toggle":
      return (
        <div className="adm-field">
          <label className="adm-toggle" htmlFor={id}>
            <input
              id={id}
              type="checkbox"
              checked={Boolean(raw)}
              onChange={e => onChange(field.key, e.target.checked)}
            />
            <span>{field.label}</span>
          </label>
          <Help text={field.help} />
        </div>
      );

    case "select":
      return (
        <div className="adm-field adm-field--narrow">
          <label htmlFor={id}>{field.label}</label>
          <select id={id} value={(raw as string) ?? ""} onChange={e => onChange(field.key, e.target.value)}>
            {field.options.map(opt => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <Help text={field.help} />
        </div>
      );

    case "image":
      return (
        <ImageField
          label={field.label}
          help={field.help}
          value={(raw as string) ?? ""}
          staged={staged}
          onChange={next => onChange(field.key, next)}
          onImage={onImage}
        />
      );

    case "stringList":
      return (
        <StringList
          label={field.label}
          itemLabel={field.itemLabel}
          help={field.help}
          value={(raw as string[]) ?? []}
          onChange={next => onChange(field.key, next)}
        />
      );

    case "paragraphs":
      return (
        <StringList
          label={field.label}
          itemLabel="Paragraph"
          help={field.help}
          multiline
          value={(raw as string[]) ?? []}
          onChange={next => onChange(field.key, next)}
        />
      );
  }
}

function ImageField({
  label,
  help,
  value,
  staged,
  onChange,
  onImage,
}: Readonly<{
  label: string;
  help?: string;
  value: string;
  staged: Record<string, string>;
  onChange: (next: string) => void;
  onImage: (image: PreparedImage) => void;
}>) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // A picture chosen a moment ago is not on the site yet, so show the local copy.
  const preview = value ? (staged[value] ?? asset(value)) : "";

  async function choose(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const image = await prepareImage(file);
      onImage(image);
      onChange(image.src);
    } catch (e) {
      setError(e instanceof Error ? e.message : "That picture could not be used.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="adm-field">
      <span className="adm-label">{label}</span>
      <div className="adm-image">
        {preview ? (
          <img src={preview} alt="" className="adm-image-preview" />
        ) : (
          <div className="adm-image-empty">No picture</div>
        )}
        <div className="adm-image-actions">
          <button type="button" className="adm-btn" onClick={() => input.current?.click()} disabled={busy}>
            {busy ? "Preparing…" : value ? "Replace" : "Choose a picture"}
          </button>
          {value && (
            <button type="button" className="adm-btn adm-btn--quiet" onClick={() => onChange("")}>
              Remove
            </button>
          )}
          <code className="adm-path">{value || "—"}</code>
        </div>
      </div>
      {error && <p className="adm-error">{error}</p>}
      <Help text={help} />
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={e => choose(e.target.files?.[0])}
      />
    </div>
  );
}

function StringList({
  label,
  itemLabel,
  help,
  value,
  multiline,
  onChange,
}: Readonly<{
  label: string;
  itemLabel: string;
  help?: string;
  value: string[];
  multiline?: boolean;
  onChange: (next: string[]) => void;
}>) {
  const set = (i: number, text: string) => onChange(value.map((v, j) => (j === i ? text : v)));
  const move = (i: number, by: number) => {
    const next = [...value];
    const target = i + by;
    if (target < 0 || target >= next.length) return;
    [next[i], next[target]] = [next[target], next[i]];
    onChange(next);
  };

  return (
    <div className="adm-field">
      <span className="adm-label">{label}</span>
      <ul className="adm-list">
        {value.map((item, i) => (
          <li key={`${i}-${item.slice(0, 12)}`}>
            {multiline ? (
              <textarea rows={4} value={item} onChange={e => set(i, e.target.value)} />
            ) : (
              <input type="text" value={item} onChange={e => set(i, e.target.value)} />
            )}
            <div className="adm-row-actions">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">↑</button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label="Move down">↓</button>
              <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="Remove">✕</button>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="adm-btn adm-btn--quiet" onClick={() => onChange([...value, ""])}>
        Add {itemLabel.toLowerCase()}
      </button>
      <Help text={help} />
    </div>
  );
}
