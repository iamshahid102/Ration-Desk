"use client";

import { useState } from "react";
import { AREAS, ITEMS, maskCnic, reportToCsv, type Item } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";

const UNITS: Record<Item, string> = {
  flour: "kg",
  rice: "kg",
  sugar: "kg",
  oil: "litres",
  daal: "kg",
};

function thisMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export default function ReportPage() {
  const { desk, version } = useDesk();
  const [month, setMonth] = useState(thisMonth);

  void version;
  const report = desk?.getMonthlyReport(month);

  function download() {
    if (!desk || !report) return;
    const csv = reportToCsv(month, report);
    const file = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = `ration-report-${month}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <main>
      <h1>Monthly report</h1>

      <label>
        Month
        <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
      </label>

      {!report ? (
        <p>Loading the desk data...</p>
      ) : (
        <>
          <h2 style={{ marginTop: "24px" }}>Families served: {report.familiesServed}</h2>

          <h3 style={{ marginTop: "24px" }}>By area</h3>
          <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead>
              <tr>
                <th style={cell}>Area</th>
                <th style={cell}>Families served</th>
              </tr>
            </thead>
            <tbody>
              {AREAS.map((area) => (
                <tr key={area}>
                  <td style={cell}>{area}</td>
                  <td style={cell}>{report.byArea[area]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ marginTop: "24px" }}>Stock used</h3>
          <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead>
              <tr>
                <th style={cell}>Item</th>
                <th style={cell}>Stock used</th>
                <th style={cell}>Unit</th>
              </tr>
            </thead>
            <tbody>
              {ITEMS.map((item) => (
                <tr key={item}>
                  <td style={cell}>{item}</td>
                  <td style={cell}>{report.stockUsed[item]}</td>
                  <td style={cell}>{UNITS[item]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ marginTop: "24px" }}>Eligible families not served this month</h3>
          {report.notServed.length === 0 ? (
            <p>Every eligible family got ration this month.</p>
          ) : (
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th style={cell}>Name</th>
                  <th style={cell}>CNIC</th>
                </tr>
              </thead>
              <tbody>
                {report.notServed.map((cnic) => (
                  <tr key={cnic}>
                    <td style={cell}>{desk?.getFamily(cnic)?.name ?? "Unknown"}</td>
                    <td style={cell}>{maskCnic(cnic)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <p style={{ marginTop: "24px" }}>
            <button type="button" onClick={download}>
              Download CSV
            </button>
          </p>
        </>
      )}
    </main>
  );
}

const cell: React.CSSProperties = { border: "1px solid #c9d2dc", padding: "6px 8px", textAlign: "left" };
