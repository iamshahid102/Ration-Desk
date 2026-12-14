"use client";

import { useState } from "react";
import { ITEMS, LOW_STOCK_LEVEL, PACKAGES, type Item } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";

const UNITS: Record<Item, string> = {
  flour: "kg",
  rice: "kg",
  sugar: "kg",
  oil: "litres",
  daal: "kg",
};

const PACKAGE_ROWS: { name: string; members: string; package: Record<Item, number> }[] = [
  { name: "Small", members: "1 to 4 members", package: PACKAGES.small },
  { name: "Large", members: "5 or more members", package: PACKAGES.large },
];

export default function StockPage() {
  const { desk, save, version } = useDesk();
  const [item, setItem] = useState<string>(ITEMS[0]);
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!desk) return;

    const result = desk.addStock(item, quantity.trim() === "" ? NaN : Number(quantity));
    if (result.ok) {
      setMessage({ ok: true, text: `${quantity} ${UNITS[item as Item]} of ${item} added.` });
      setQuantity("");
      save();
    } else {
      setMessage({ ok: false, text: result.error });
    }
  }

  void version; // the tables are redrawn after every save()
  const stock = desk?.getStock() ?? { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 };
  const low = desk?.getLowStockItems() ?? [];

  return (
    <main>
      <h1>Stock</h1>
      <p>Add what arrives. An item is running low when it is below {LOW_STOCK_LEVEL}.</p>

      <form onSubmit={add} style={{ display: "flex", gap: "8px", alignItems: "end", flexWrap: "wrap" }}>
        <label>
          Item
          <select value={item} onChange={(e) => setItem(e.target.value)}>
            {ITEMS.map((name) => (
              <option key={name} value={name}>
                {name} ({UNITS[name]})
              </option>
            ))}
          </select>
        </label>
        <label>
          Quantity
          <input value={quantity} onChange={(e) => setQuantity(e.target.value)} style={{ width: "110px" }} />
        </label>
        <button type="submit">Add stock</button>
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
          Running low: {low.map((name) => `${name} (${stock[name]} ${UNITS[name]})`).join(", ")}. Ask for more.
        </p>
      )}

      <h2 style={{ marginTop: "32px" }}>What the desk has</h2>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={cell}>Item</th>
            <th style={cell}>Amount</th>
            <th style={cell}>Unit</th>
          </tr>
        </thead>
        <tbody>
          {ITEMS.map((name) => (
            <tr key={name} style={stock[name] < LOW_STOCK_LEVEL ? { background: "#fff6e5" } : undefined}>
              <td style={cell}>{name}</td>
              <td style={cell}>{stock[name]}</td>
              <td style={cell}>{UNITS[name]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: "32px" }}>Packages</h2>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={cell}>Package</th>
            <th style={cell}>Family size</th>
            {ITEMS.map((name) => (
              <th key={name} style={cell}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PACKAGE_ROWS.map((row) => (
            <tr key={row.name}>
              <td style={cell}>{row.name}</td>
              <td style={cell}>{row.members}</td>
              {ITEMS.map((name) => (
                <td key={name} style={cell}>
                  {row.package[name]} {UNITS[name]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

const cell: React.CSSProperties = { border: "1px solid #c9d2dc", padding: "6px 8px", textAlign: "left" };
