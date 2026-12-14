import { describe, it, expect } from "vitest";
import { createRationDesk, reportToCsv, ITEMS, AREAS } from "@/lib/ration-desk";

// Made-up data only.
const A = { name: "Family A", cnic: "42101-1111111-1", phone: "03001111111", area: "Orangi", members: 4, income: 20000 };
const B = { name: "Family B", cnic: "42101-2222222-2", phone: "03002222222", area: "Orangi", members: 5, income: 30000 };
const C = { name: "Family C", cnic: "42101-3333333-3", phone: "03003333333", area: "Lyari", members: 4, income: 20000 };
const D = { name: "Family D", cnic: "42101-4444444-4", phone: "03004444444", area: "Malir", members: 5, income: 50000 }; // review
const E = { name: "Family E", cnic: "42101-5555555-5", phone: "03005555555", area: "Korangi", members: 3, income: 15000 };

// Setup from the spec: A and B served in December 2026, C served in January 2027.
function setup() {
  const desk = createRationDesk();
  for (const item of ITEMS) desk.addStock(item, 200);
  [A, B, C, D, E].forEach((f) => desk.registerFamily(f));
  desk.distribute(A.cnic, "2026-12-05");
  desk.distribute(B.cnic, "2026-12-06");
  desk.distribute(C.cnic, "2027-01-03");
  return desk;
}

describe("Feature 4: Monthly report", () => {
  // R22
  it("R22-a: December has 2 families served", () => {
    expect(setup().getMonthlyReport("2026-12").familiesServed).toBe(2);
  });
  it("R22-b: a month with no rations has 0 families served", () => {
    expect(setup().getMonthlyReport("2026-11").familiesServed).toBe(0);
  });
  it("R22-c: December rations do not count in January", () => {
    expect(setup().getMonthlyReport("2027-01").familiesServed).toBe(1);
  });

  // R23
  it("R23-a: December by area shows all 5 areas, Orangi 2", () => {
    expect(setup().getMonthlyReport("2026-12").byArea).toEqual({
      "Naya Nazimabad": 0, Orangi: 2, Korangi: 0, Lyari: 0, Malir: 0,
    });
  });
  it("R23-b: an empty desk shows all 5 areas with 0", () => {
    const byArea = createRationDesk().getMonthlyReport("2026-12").byArea;
    expect(Object.keys(byArea).sort()).toEqual([...AREAS].sort());
    expect(Object.values(byArea).every((n) => n === 0)).toBe(true);
  });
  it("R23-c: January by area has Lyari 1 and Orangi 0", () => {
    const byArea = setup().getMonthlyReport("2027-01").byArea;
    expect(byArea.Lyari).toBe(1);
    expect(byArea.Orangi).toBe(0);
  });

  // R24
  it("R24-a: December stock used is Small + Large", () => {
    expect(setup().getMonthlyReport("2026-12").stockUsed).toEqual({
      flour: 30, rice: 15, sugar: 6, oil: 6, daal: 6,
    });
  });
  it("R24-b: a month with no rations shows all 5 items with 0", () => {
    expect(setup().getMonthlyReport("2026-11").stockUsed).toEqual({
      flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0,
    });
  });
  it("R24-c: January stock used is one Small package", () => {
    expect(setup().getMonthlyReport("2027-01").stockUsed).toEqual({
      flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2,
    });
  });

  // R25
  it("R25-a: December not served is C and E (D is in review)", () => {
    expect(setup().getMonthlyReport("2026-12").notServed).toEqual([C.cnic, E.cnic]);
  });
  it("R25-b: January not served is A, B and E", () => {
    expect(setup().getMonthlyReport("2027-01").notServed).toEqual([A.cnic, B.cnic, E.cnic]);
  });
  it("R25-c: a month with no rations lists all eligible families", () => {
    expect(setup().getMonthlyReport("2026-11").notServed).toEqual([A.cnic, B.cnic, C.cnic, E.cnic]);
  });
  it("R25-d: an empty desk has nobody in not served", () => {
    expect(createRationDesk().getMonthlyReport("2026-12").notServed).toEqual([]);
  });

  // R26
  function csvLines(desk: ReturnType<typeof createRationDesk>, month: string) {
    return reportToCsv(month, desk.getMonthlyReport(month)).split("\n");
  }
  it("R26-a: the CSV has the month and the families served", () => {
    const lines = csvLines(setup(), "2026-12");
    expect(lines).toContain("Month,2026-12");
    expect(lines).toContain("Families served,2");
  });
  it("R26-b: the CSV has a line for each of the 5 areas, even with 0", () => {
    const lines = csvLines(setup(), "2026-12");
    expect(lines).toContain("Orangi,2");
    expect(lines).toContain("Malir,0");
    for (const area of AREAS) expect(lines.some((l) => l.startsWith(`${area},`))).toBe(true);
  });
  it("R26-c: the CSV has a line for each of the 5 items", () => {
    const lines = csvLines(setup(), "2026-12");
    expect(lines).toContain("flour,30");
    expect(lines).toContain("daal,6");
    for (const item of ITEMS) expect(lines.some((l) => l.startsWith(`${item},`))).toBe(true);
  });
  it("R26-d: the CSV shows masked CNICs and no full CNIC", () => {
    const csv = reportToCsv("2026-12", setup().getMonthlyReport("2026-12"));
    expect(csv).toContain("42101-*******-3");
    expect(csv).toContain("42101-*******-5");
    expect(csv).not.toContain(C.cnic);
    expect(csv).not.toContain(E.cnic);
  });
  it("R26-e: an empty desk still gives a CSV with zeros and no CNIC lines", () => {
    const csv = reportToCsv("2026-12", createRationDesk().getMonthlyReport("2026-12"));
    const lines = csv.split("\n");
    expect(lines).toContain("Month,2026-12");
    expect(lines).toContain("Families served,0");
    expect(lines).toContain("Orangi,0");
    expect(lines).toContain("flour,0");
    expect(csv).not.toMatch(/\d{5}-/);
  });
});
