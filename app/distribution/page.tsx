"use client";

import { useState } from "react";
import { ITEMS, maskCnic, type Item } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";

const UNITS: Record<Item, string> = {
  flour: "kg",
  rice: "kg",
  sugar: "kg",
  oil: "litres",
  daal: "kg",
};

type Slip = {
  number: string;
  name: string;
  cnic: string;
  area: string;
  date: string;
  size: string;
  package: Record<Item, number>;
};

function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export default function DistributionPage() {
  const { desk, save, version } = useDesk();
  const [cnic, setCnic] = useState("");
  const [date, setDate] = useState(today);
  const [slip, setSlip] = useState<Slip | null>(null);
  const [error, setError] = useState<string | null>(null);

  function give(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!desk) return;

    const family = desk.getFamily(cnic.trim());
    const result = desk.distribute(cnic.trim(), date);

    if (result.ok && family) {
      setSlip({
        number: result.slip,
        name: family.name,
        cnic: maskCnic(family.cnic),
        area: family.area,
        date,
        size: family.members >= 5 ? "Large" : "Small",
        package: result.package,
      });
      setError(null);
      setCnic("");
      save();
    } else {
      setSlip(null);
      setError(result.ok ? "Something went wrong. The family was not found." : result.error);
    }
  }

  void version; // the stock below is redrawn after every save()
  const stock = desk?.getStock() ?? { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 };
  const low = desk?.getLowStockItems() ?? [];

  return (
    <main>
      <h1>Distribution</h1>
      <p>Enter the CNIC and give the monthly ration. One ration for each family in a month.</p>

      <form onSubmit={give} style={{ display: "flex", gap: "8px", alignItems: "end", flexWrap: "wrap" }}>
        <label>
          CNIC (like 42101-1234567-1)
          <input value={cnic} onChange={(e) => setCnic(e.target.value)} style={{ width: "180px" }} />
        </label>
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <button type="submit">Give ration</button>
      </form>

      {error && (
        <p role="alert" style={{ marginTop: "16px", padding: "8px 12px", border: "1px solid #c62828", color: "#c62828" }}>
          {error}
        </p>
      )}

      {slip && (
        <section style={{ marginTop: "16px", padding: "12px", border: "1px solid #2e7d32" }}>
          <h2 style={{ margin: "0 0 8px" }}>Slip {slip.number}</h2>
          <p style={{ margin: "4px 0" }}>Name: {slip.name}</p>
          <p style={{ margin: "4px 0" }}>CNIC: {slip.cnic}</p>
          <p style={{ margin: "4px 0" }}>Area: {slip.area}</p>
          <p style={{ margin: "4px 0" }}>Date: {slip.date}</p>
          <p style={{ margin: "4px 0" }}>Package: {slip.size}</p>
          <p style={{ margin: "4px 0" }}>
            {ITEMS.map((item) => `${item} ${slip.package[item]} ${UNITS[item]}`).join(", ")}
          </p>
        </section>
      )}

      {low.length > 0 && (
        <p
          style={{
            marginTop: "16px",
            padding: "8px 12px",
            border: "1px solid #b26a00",
            background: "#fff6e5",
            color: "#7a4a00",
          }}
        >
          Running low: {low.map((item) => `${item} (${stock[item]} ${UNITS[item]})`).join(", ")}. Ask for more.
        </p>
      )}

      <h2 style={{ marginTop: "32px" }}>Stock now</h2>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={cell}>Item</th>
            <th style={cell}>Amount</th>
            <th style={cell}>Unit</th>
          </tr>
        </thead>
        <tbody>
          {ITEMS.map((item) => (
            <tr key={item}>
              <td style={cell}>{item}</td>
              <td style={cell}>{stock[item]}</td>
              <td style={cell}>{UNITS[item]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

const cell: React.CSSProperties = { border: "1px solid #c9d2dc", padding: "6px 8px", textAlign: "left" };
