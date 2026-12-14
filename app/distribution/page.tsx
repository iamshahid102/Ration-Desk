"use client";

import { useRef, useState } from "react";
import { ITEMS, maskCnic, type Item } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";
import { Banner, Card, Field, Loading, LowStock, PageHeader } from "../ui";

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
  const cnicInput = useRef<HTMLInputElement | null>(null);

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
      cnicInput.current?.focus(); // ready for the next family (U14)
    } else {
      setSlip(null);
      setError(result.ok ? "Something went wrong. The family was not found." : result.error);
    }
  }

  void version; // the stock below is redrawn after every save()
  const stock = desk?.getStock() ?? { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 };
  const low = desk?.getLowStockItems() ?? [];

  return (
    <>
      <PageHeader
        title="Distribution"
        intro="Enter the CNIC and give the monthly ration. One ration for each family in a month."
      />

      <Card title="Give ration">
        <form onSubmit={give} noValidate>
          <div className="form-grid">
            <div className="form-row">
              <Field
                id="cnic"
                label="CNIC"
                hint="Like 42101-1234567-1"
                value={cnic}
                onChange={setCnic}
                inputRef={cnicInput}
              />
              <Field id="date" label="Date" type="date" value={date} onChange={setDate} />
            </div>
            {error ? <Banner kind="bad" text={error} /> : null}
            <div>
              <button type="submit" className="btn-main">
                Give ration
              </button>
            </div>
          </div>
        </form>
      </Card>

      {slip ? (
        <Card title="Ration slip">
          <p className="slip-number">{slip.number}</p>
          <p className="slip-line">
            <span className="slip-name">Name: </span>
            {slip.name}
          </p>
          <p className="slip-line">
            <span className="slip-name">CNIC: </span>
            {slip.cnic}
          </p>
          <p className="slip-line">
            <span className="slip-name">Area: </span>
            {slip.area}
          </p>
          <p className="slip-line">
            <span className="slip-name">Date: </span>
            {slip.date}
          </p>
          <p className="slip-line">
            <span className="slip-name">Package: </span>
            {slip.size}
          </p>
          <p className="slip-line">
            <span className="slip-name">Items: </span>
            {ITEMS.map((item) => `${item} ${slip.package[item]} ${UNITS[item]}`).join(", ")}
          </p>
        </Card>
      ) : null}

      <LowStock items={low.map((item) => ({ name: item, amount: stock[item], unit: UNITS[item] }))} />

      <Card title="Stock now">
        {!desk ? (
          <Loading />
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th className="num">Amount</th>
                  <th>Unit</th>
                </tr>
              </thead>
              <tbody>
                {ITEMS.map((item) => (
                  <tr key={item}>
                    <td>{item}</td>
                    <td className="num">{stock[item]}</td>
                    <td>{UNITS[item]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
