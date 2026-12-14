import type { ReactNode, RefObject } from "react";
import type { Status } from "@/lib/ration-desk";

/** The page name and one short line under it (U1, U23). */
export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <>
      <h1>{title}</h1>
      <p className="intro">{intro}</p>
    </>
  );
}

/** A white box with a title (U4). */
export function Card({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="card">
      {title ? <h2>{title}</h2> : null}
      {children}
    </section>
  );
}

/** A message that stays until the next action (U8, U9, U19). */
export function Banner({ kind, text }: { kind: "ok" | "warn" | "bad"; text: ReactNode }) {
  return (
    <p className={`banner banner-${kind}`} role={kind === "bad" ? "alert" : "status"}>
      {text}
    </p>
  );
}

const STATUS_LOOK: Record<Status, { text: string; className: string }> = {
  eligible: { text: "Eligible", className: "badge badge-ok" },
  review: { text: "Review", className: "badge badge-warn" },
  not_eligible: { text: "Not eligible", className: "badge badge-bad" },
};

/** The status as a word and a colour (U12). */
export function StatusBadge({ status }: { status: Status }) {
  const look = STATUS_LOOK[status];
  return <span className={look.className}>{look.text}</span>;
}

/** A warning when items run low (U13). Nothing is shown when all items are fine. */
export function LowStock({ items }: { items: { name: string; amount: number; unit: string }[] }) {
  if (items.length === 0) return null;
  const list = items.map((item) => `${item.name} (${item.amount} ${item.unit})`).join(", ");
  return <Banner kind="warn" text={`Running low: ${list}. Ask for more stock.`} />;
}

/** A field with its label above it, a hint, and a message under it (U5, U7, U19). */
export function Field({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  type = "text",
  options,
  inputRef,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date" | "month";
  options?: readonly { value: string; label: string }[];
  inputRef?: RefObject<HTMLInputElement | null>;
}) {
  const hintId = hint && !error ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      {options ? (
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          ref={inputRef}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
      )}
      {error ? (
        <p className="field-error-text" id={errorId} role="alert">
          {error}
        </p>
      ) : hint ? (
        <span className="field-hint" id={hintId}>
          {hint}
        </span>
      ) : null}
    </div>
  );
}

/** Shown while the saved desk is read from the browser. */
export function Loading() {
  return <p className="intro">Loading the desk data...</p>;
}
