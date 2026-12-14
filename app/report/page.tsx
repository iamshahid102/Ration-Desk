"use client";

import { useState } from "react";
import { AREAS, ITEMS, maskCnic, reportToCsv, type Item } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";
import { Card, Field, Loading, PageHeader } from "../ui";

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
    <>
      <PageHeader title="Monthly report" intro="Choose a month. The numbers below are for that month only." />

      {/* Month and download on one row (U15). */}
      <div className="toolbar">
        <Field id="month" label="Month" type="month" value={month} onChange={setMonth} />
        <div>
          <button type="button" className="btn-main" onClick={download}>
            Download CSV
          </button>
        </div>
      </div>

      {!report ? (
        <Loading />
      ) : (
        <>
          <Card title="Families served">
            <p className="big-number">{report.familiesServed}</p>
          </Card>

          <Card title="By area">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Area</th>
                    <th className="num">Families served</th>
                  </tr>
                </thead>
                <tbody>
                  {AREAS.map((area) => (
                    <tr key={area}>
                      <td>{area}</td>
                      <td className="num">{report.byArea[area]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Stock used">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th className="num">Stock used</th>
                    <th>Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {ITEMS.map((item) => (
                    <tr key={item}>
                      <td>{item}</td>
                      <td className="num">{report.stockUsed[item]}</td>
                      <td>{UNITS[item]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Eligible families not served this month">
            {report.notServed.length === 0 ? (
              <p>Every eligible family got ration this month.</p>
            ) : (
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>CNIC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.notServed.map((cnic) => (
                      <tr key={cnic}>
                        <td>{desk?.getFamily(cnic)?.name ?? "Unknown"}</td>
                        <td>{maskCnic(cnic)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}
    </>
  );
}
