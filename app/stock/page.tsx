"use client";

import { useState } from "react";
import { ITEMS, LOW_STOCK_LEVEL, PACKAGES, type Item } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";
import { Banner, Card, Field, Loading, LowStock, PageHeader } from "../ui";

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
  const [message, setMessage] = useState<{ kind: "ok" | "bad"; text: string } | null>(null);

  function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!desk) return;

    const result = desk.addStock(item, quantity.trim() === "" ? NaN : Number(quantity));
    if (result.ok) {
      setMessage({ kind: "ok", text: `${quantity} ${UNITS[item as Item]} of ${item} added.` });
      setQuantity("");
      save();
    } else {
      setMessage({ kind: "bad", text: result.error });
    }
  }

  void version; // the tables are redrawn after every save()
  const stock = desk?.getStock() ?? { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 };
  const low = desk?.getLowStockItems() ?? [];

  return (
    <>
      <PageHeader
        title="Stock"
        intro={`Add what arrives. An item is running low when it is below ${LOW_STOCK_LEVEL}.`}
      />

      {/* Low stock is shown above the tables (U13). */}
      <LowStock items={low.map((name) => ({ name, amount: stock[name], unit: UNITS[name] }))} />

      <Card title="Add stock">
        <form onSubmit={add} noValidate>
          <div className="form-grid">
            <div className="form-row">
              <Field
                id="item"
                label="Item"
                value={item}
                onChange={setItem}
                options={ITEMS.map((name) => ({ value: name, label: `${name} (${UNITS[name]})` }))}
              />
              <Field
                id="quantity"
                label="Quantity"
                hint="A whole number above 0"
                value={quantity}
                onChange={setQuantity}
              />
            </div>
            {message ? <Banner kind={message.kind} text={message.text} /> : null}
            <div>
              <button type="submit" className="btn-main">
                Add stock
              </button>
            </div>
          </div>
        </form>
      </Card>

      <Card title="What the desk has">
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
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {ITEMS.map((name) => {
                  const isLow = stock[name] < LOW_STOCK_LEVEL;
                  return (
                    <tr key={name} className={isLow ? "low" : undefined}>
                      <td>{name}</td>
                      <td className="num">{stock[name]}</td>
                      <td>{UNITS[name]}</td>
                      <td>{isLow ? <span className="badge badge-warn">Low</span> : null}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Packages">
        <div className="table-scroll">
          <table className="table-wide">
            <thead>
              <tr>
                <th>Package</th>
                <th>Family size</th>
                {ITEMS.map((name) => (
                  <th key={name} className="num">
                    {name} ({UNITS[name]})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PACKAGE_ROWS.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.members}</td>
                  {ITEMS.map((name) => (
                    <td key={name} className="num">
                      {row.package[name]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
