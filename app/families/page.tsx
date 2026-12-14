"use client";

import { useState } from "react";
import { AREAS, maskCnic, type Family, type Status } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";

const EMPTY_FORM = {
  name: "",
  cnic: "",
  phone: "",
  area: AREAS[0] as string,
  members: "",
  income: "",
};

const STATUS_TEXT: Record<Status, string> = {
  eligible: "Eligible: this family can get ration.",
  review: "Review: a supervisor must check this family. No ration yet.",
  not_eligible: "Not eligible: this family cannot get ration.",
};

export default function FamiliesPage() {
  const { desk, save, version } = useDesk();
  const [form, setForm] = useState(EMPTY_FORM);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  function change(field: keyof typeof EMPTY_FORM, value: string) {
    setForm((old) => ({ ...old, [field]: value }));
  }

  function register(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!desk) return;

    const result = desk.registerFamily({
      name: form.name,
      cnic: form.cnic,
      phone: form.phone,
      area: form.area,
      members: form.members.trim() === "" ? NaN : Number(form.members),
      income: form.income.trim() === "" ? NaN : Number(form.income),
    });

    if (result.ok) {
      setMessage({ ok: true, text: `Family saved. ${STATUS_TEXT[result.status]}` });
      setForm(EMPTY_FORM);
      save();
    } else {
      setMessage({ ok: false, text: result.error });
    }
  }

  // The list comes from the saved data, with the CNIC masked (R9).
  const families = ((desk?.getData() as { families?: Family[] } | undefined)?.families ?? []) as Family[];
  void version; // the list is redrawn after every save()

  return (
    <main>
      <h1>Families</h1>
      <p>Register a family. The desk decides from the income per person.</p>

      <form onSubmit={register} style={{ display: "grid", gap: "8px", maxWidth: "420px" }}>
        <label>
          Name of the head of the family
          <input value={form.name} onChange={(e) => change("name", e.target.value)} />
        </label>
        <label>
          CNIC (like 42101-1234567-1)
          <input value={form.cnic} onChange={(e) => change("cnic", e.target.value)} />
        </label>
        <label>
          Phone (like 03001234567)
          <input value={form.phone} onChange={(e) => change("phone", e.target.value)} />
        </label>
        <label>
          Area
          <select value={form.area} onChange={(e) => change("area", e.target.value)}>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>
        <label>
          Family members (1 to 20)
          <input value={form.members} onChange={(e) => change("members", e.target.value)} />
        </label>
        <label>
          Monthly income of the whole family (rupees)
          <input value={form.income} onChange={(e) => change("income", e.target.value)} />
        </label>
        <button type="submit">Register</button>
      </form>

      {message && (
        <p
          role="status"
          style={{
            marginTop: "16px",
            padding: "8px 12px",
            border: `1px solid ${message.ok ? "#2e7d32" : "#c62828"}`,
            color: message.ok ? "#2e7d32" : "#c62828",
          }}
        >
          {message.text}
        </p>
      )}

      <h2 style={{ marginTop: "32px" }}>Registered families</h2>
      {families.length === 0 ? (
        <p>No family registered yet.</p>
      ) : (
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={cell}>Name</th>
              <th style={cell}>CNIC</th>
              <th style={cell}>Area</th>
              <th style={cell}>Members</th>
              <th style={cell}>Status</th>
            </tr>
          </thead>
          <tbody>
            {families.map((family) => (
              <tr key={family.cnic}>
                <td style={cell}>{family.name}</td>
                <td style={cell}>{maskCnic(family.cnic)}</td>
                <td style={cell}>{family.area}</td>
                <td style={cell}>{family.members}</td>
                <td style={cell}>{family.status.replace("_", " ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

const cell: React.CSSProperties = { border: "1px solid #c9d2dc", padding: "6px 8px", textAlign: "left" };
