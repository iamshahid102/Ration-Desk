import { describe, it, expect } from "vitest";
import { createRationDesk, ITEMS } from "@/lib/ration-desk";

// Made-up data only.
const RASHID = {
  name: "Rashid Ali", cnic: "42101-1111111-1", phone: "03001234567",
  area: "Orangi", members: 4, income: 20000, // 5,000 each: eligible, Small
};
const BIG = {
  name: "Sara Khan", cnic: "42101-2222222-2", phone: "03111234567",
  area: "Korangi", members: 5, income: 30000, // 6,000 each: eligible, Large
};
const REVIEW = {
  name: "Imran Shah", cnic: "42101-3333333-3", phone: "03211234567",
  area: "Malir", members: 5, income: 50000, // 10,000 each: review
};
const NOT_ELIGIBLE = {
  name: "Bilal Raza", cnic: "42101-4444444-4", phone: "03331234567",
  area: "Lyari", members: 5, income: 70000, // 14,000 each: not eligible
};

type Desk = ReturnType<typeof createRationDesk>;

function stockedDesk(amount = 100) {
  const desk = createRationDesk();
  for (const item of ITEMS) desk.addStock(item, amount);
  [RASHID, BIG, REVIEW, NOT_ELIGIBLE].forEach((f) => desk.registerFamily(f));
  return desk;
}

function deskWithStock(stock: Record<string, number>) {
  const desk = createRationDesk();
  for (const [item, quantity] of Object.entries(stock)) {
    if (quantity > 0) desk.addStock(item, quantity);
  }
  [RASHID, BIG, REVIEW, NOT_ELIGIBLE].forEach((f) => desk.registerFamily(f));
  return desk;
}

function slipOfNextRation(desk: Desk, cnic: string, date: string) {
  const r = desk.distribute(cnic, date);
  return r.ok ? r.slip : undefined;
}

describe("Feature 3: Distribution day", () => {
  // R16
  it("R16-a: an eligible family gets ration", () => {
    const desk = stockedDesk();
    expect(desk.distribute(RASHID.cnic, "2026-12-14")).toMatchObject({ ok: true });
  });
  it("R16-b: a review family is refused and the message mentions a supervisor", () => {
    const desk = stockedDesk();
    const r = desk.distribute(REVIEW.cnic, "2026-12-14");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/supervisor/i);
  });
  it("R16-c: a not-eligible family is refused with 'not eligible'", () => {
    const desk = stockedDesk();
    const r = desk.distribute(NOT_ELIGIBLE.cnic, "2026-12-14");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/not eligible/i);
  });
  it("R16-d: a refused review family changes nothing", () => {
    const desk = stockedDesk();
    const before = desk.getStock();
    desk.distribute(REVIEW.cnic, "2026-12-14");
    expect(desk.getStock()).toEqual(before);
    expect(slipOfNextRation(desk, RASHID.cnic, "2026-12-14")).toBe("SLIP-0001");
  });

  // R17
  it("R17-a: a CNIC that is not registered is refused", () => {
    const desk = stockedDesk();
    const r = desk.distribute("42101-9999999-9", "2026-12-14");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/not registered/i);
  });
  it("R17-b: that refusal changes nothing", () => {
    const desk = stockedDesk();
    const before = desk.getStock();
    desk.distribute("42101-9999999-9", "2026-12-14");
    expect(desk.getStock()).toEqual(before);
    expect(slipOfNextRation(desk, RASHID.cnic, "2026-12-14")).toBe("SLIP-0001");
  });

  // R18
  it("R18-a: a second ration in the same month is refused", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-14");
    const r = desk.distribute(RASHID.cnic, "2026-12-20");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/already/i);
  });
  it("R18-b: a second ration on the same day is refused", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-14");
    expect(desk.distribute(RASHID.cnic, "2026-12-14").ok).toBe(false);
  });
  it("R18-c: 1 December and 31 December are the same month, so the second is refused", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-01");
    expect(desk.distribute(RASHID.cnic, "2026-12-31").ok).toBe(false);
  });
  it("R18-d: 31 December and then 1 January are different months, so the second is accepted", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-31");
    expect(desk.distribute(RASHID.cnic, "2027-01-01")).toMatchObject({ ok: true });
  });
  it("R18-e: a refused second ration changes nothing", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-14");
    const stockAfterFirst = desk.getStock();
    desk.distribute(RASHID.cnic, "2026-12-20");
    expect(desk.getStock()).toEqual(stockAfterFirst);
    expect(slipOfNextRation(desk, BIG.cnic, "2026-12-21")).toBe("SLIP-0002");
  });

  // R19
  it("R19-a: a family of 4 gets the Small package", () => {
    const desk = stockedDesk();
    expect(desk.distribute(RASHID.cnic, "2026-12-14")).toMatchObject({
      ok: true,
      package: { flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2 },
    });
  });
  it("R19-b: a family of 5 gets the Large package", () => {
    const desk = stockedDesk();
    expect(desk.distribute(BIG.cnic, "2026-12-14")).toMatchObject({
      ok: true,
      package: { flour: 20, rice: 10, sugar: 4, oil: 4, daal: 4 },
    });
  });
  it("R19-c: one item short refuses the ration and changes nothing", () => {
    const desk = deskWithStock({ flour: 100, rice: 100, sugar: 100, oil: 1, daal: 100 });
    const before = desk.getStock();
    const r = desk.distribute(RASHID.cnic, "2026-12-14");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/stock/i);
    expect(desk.getStock()).toEqual(before);
    expect(desk.getMonthlyReport("2026-12").familiesServed).toBe(0);
  });
  it("R19-d: stock exactly equal to a Large package is accepted", () => {
    const desk = deskWithStock({ flour: 20, rice: 10, sugar: 4, oil: 4, daal: 4 });
    expect(desk.distribute(BIG.cnic, "2026-12-14")).toMatchObject({ ok: true });
  });

  // R20
  it("R20-a: giving ration reduces the stock by the package", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-14");
    expect(desk.getStock()).toEqual({ flour: 90, rice: 95, sugar: 98, oil: 98, daal: 98 });
  });
  it("R20-b: two rations reduce the stock twice", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-14"); // Small
    desk.distribute(BIG.cnic, "2026-12-14"); // Large
    expect(desk.getStock().flour).toBe(70);
  });

  // R21
  it("R21-a: the first slip is SLIP-0001", () => {
    const desk = stockedDesk();
    expect(desk.distribute(RASHID.cnic, "2026-12-14")).toMatchObject({ ok: true, slip: "SLIP-0001" });
  });
  it("R21-b: the second slip is SLIP-0002", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-14");
    expect(desk.distribute(BIG.cnic, "2026-12-14")).toMatchObject({ ok: true, slip: "SLIP-0002" });
  });
  it("R21-c: a refused try does not use a slip number", () => {
    const desk = deskWithStock({ flour: 100, rice: 100, sugar: 100, oil: 1, daal: 100 });
    expect(desk.distribute(RASHID.cnic, "2026-12-14").ok).toBe(false);
    desk.addStock("oil", 100);
    expect(desk.distribute(RASHID.cnic, "2026-12-14")).toMatchObject({ ok: true, slip: "SLIP-0001" });
  });
  it("R21-d: slip numbers continue after saving and loading", () => {
    const desk = stockedDesk();
    desk.distribute(RASHID.cnic, "2026-12-14");
    const saved = JSON.parse(JSON.stringify(desk.getData())); // like localStorage
    const again = createRationDesk(saved);
    expect(again.distribute(BIG.cnic, "2026-12-15")).toMatchObject({ ok: true, slip: "SLIP-0002" });
  });

  // R15 (giving ration never takes stock below 0)
  it("R15-b: stock exactly equal to a Small package ends at 0, not below", () => {
    const desk = deskWithStock({ flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2 });
    expect(desk.distribute(RASHID.cnic, "2026-12-14")).toMatchObject({ ok: true });
    expect(desk.getStock()).toEqual({ flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 });
  });
  it("R15-c: flour at 9 refuses the ration and every item stays as before", () => {
    const desk = deskWithStock({ flour: 9, rice: 100, sugar: 100, oil: 100, daal: 100 });
    const before = desk.getStock();
    expect(desk.distribute(RASHID.cnic, "2026-12-14").ok).toBe(false);
    expect(desk.getStock()).toEqual(before);
  });

  // O1: order of checks
  it("O1-a: not registered is shown before not enough stock", () => {
    const desk = createRationDesk(); // empty stock
    const r = desk.distribute("42101-9999999-9", "2026-12-14");
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.error).toMatch(/not registered/i);
      expect(r.error).not.toMatch(/stock/i);
    }
  });
  it("O1-b: review is shown before not enough stock", () => {
    const desk = deskWithStock({});
    const r = desk.distribute(REVIEW.cnic, "2026-12-14");
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.error).toMatch(/supervisor/i);
      expect(r.error).not.toMatch(/stock/i);
    }
  });
  it("O1-c: already received is shown before not enough stock", () => {
    const desk = deskWithStock({ flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2 });
    desk.distribute(RASHID.cnic, "2026-12-14"); // uses all stock
    const r = desk.distribute(RASHID.cnic, "2026-12-20");
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.error).toMatch(/already/i);
      expect(r.error).not.toMatch(/stock/i);
    }
  });

  // D3: dates
  it("D3-a: a date like 14-12-2026 is refused and nothing changes", () => {
    const desk = stockedDesk();
    const before = desk.getStock();
    expect(desk.distribute(RASHID.cnic, "14-12-2026").ok).toBe(false);
    expect(desk.getStock()).toEqual(before);
    expect(slipOfNextRation(desk, RASHID.cnic, "2026-12-14")).toBe("SLIP-0001");
  });
  it("D3-b: a date like 2026-13-40 is refused and nothing changes", () => {
    const desk = stockedDesk();
    const before = desk.getStock();
    expect(desk.distribute(RASHID.cnic, "2026-13-40").ok).toBe(false);
    expect(desk.getStock()).toEqual(before);
    expect(slipOfNextRation(desk, RASHID.cnic, "2026-12-14")).toBe("SLIP-0001");
  });
});
