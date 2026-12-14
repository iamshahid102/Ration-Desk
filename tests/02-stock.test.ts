import { describe, it, expect } from "vitest";
import { createRationDesk, packageFor, ITEMS } from "@/lib/ration-desk";

// Stock amounts for the tests. The low level is 20 (spec R14).
const zero = { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 };

function fill(desk: ReturnType<typeof createRationDesk>, amounts: Partial<typeof zero>) {
  for (const [item, quantity] of Object.entries(amounts)) {
    if (quantity && quantity > 0) desk.addStock(item, quantity);
  }
}

describe("Feature 2: Stock", () => {
  // R11
  it("R11-a: a new desk has 0 of every item", () => {
    expect(createRationDesk().getStock()).toEqual(zero);
  });
  it("R11-b: the desk has exactly the 5 items", () => {
    expect(Object.keys(createRationDesk().getStock()).sort()).toEqual([...ITEMS].sort());
  });

  // R12
  it("R12-a: adding 50 rice makes rice 50 and the rest stay 0", () => {
    const desk = createRationDesk();
    expect(desk.addStock("rice", 50).ok).toBe(true);
    expect(desk.getStock()).toEqual({ ...zero, rice: 50 });
  });
  it("R12-b: adding 25 more rice makes it 75", () => {
    const desk = createRationDesk();
    desk.addStock("rice", 50);
    desk.addStock("rice", 25);
    expect(desk.getStock().rice).toBe(75);
  });
  it("R12-c: quantity 0 is refused", () => {
    const desk = createRationDesk();
    expect(desk.addStock("rice", 0).ok).toBe(false);
    expect(desk.getStock()).toEqual(zero);
  });
  it("R12-d: quantity -5 is refused", () => {
    const desk = createRationDesk();
    expect(desk.addStock("rice", -5).ok).toBe(false);
    expect(desk.getStock()).toEqual(zero);
  });
  it("R12-e: quantity 2.5 is refused", () => {
    const desk = createRationDesk();
    expect(desk.addStock("rice", 2.5).ok).toBe(false);
    expect(desk.getStock()).toEqual(zero);
  });
  it("R12-f: an unknown item is refused", () => {
    const desk = createRationDesk();
    expect(desk.addStock("sugarcane", 10).ok).toBe(false);
    expect(desk.getStock()).toEqual(zero);
  });
  it("R12-g: a refused change leaves all stock as before", () => {
    const desk = createRationDesk();
    desk.addStock("rice", 50);
    const before = desk.getStock();
    desk.addStock("rice", -5);
    desk.addStock("unknown", 5);
    desk.addStock("flour", 2.5);
    expect(desk.getStock()).toEqual(before);
  });

  // R13
  it("R13-a: a family of 4 gets the Small package", () => {
    expect(packageFor(4)).toEqual({ flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2 });
  });
  it("R13-b: a family of 5 gets the Large package", () => {
    expect(packageFor(5)).toEqual({ flour: 20, rice: 10, sugar: 4, oil: 4, daal: 4 });
  });
  it("R13-c: a family of 1 gets the Small package", () => {
    expect(packageFor(1)).toEqual({ flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2 });
  });
  it("R13-d: a family of 20 gets the Large package", () => {
    expect(packageFor(20)).toEqual({ flour: 20, rice: 10, sugar: 4, oil: 4, daal: 4 });
  });

  // R14
  it("R14-a: a new desk has all 5 items low", () => {
    expect(createRationDesk().getLowStockItems()).toEqual(["flour", "rice", "sugar", "oil", "daal"]);
  });
  it("R14-b: rice at 19 is low", () => {
    const desk = createRationDesk();
    fill(desk, { flour: 100, rice: 19, sugar: 100, oil: 100, daal: 100 });
    expect(desk.getLowStockItems()).toEqual(["rice"]);
  });
  it("R14-c: rice at exactly 20 is not low", () => {
    const desk = createRationDesk();
    fill(desk, { flour: 100, rice: 20, sugar: 100, oil: 100, daal: 100 });
    expect(desk.getLowStockItems()).toEqual([]);
  });
  it("R14-d: rice at 21 is not low", () => {
    const desk = createRationDesk();
    fill(desk, { flour: 100, rice: 21, sugar: 100, oil: 100, daal: 100 });
    expect(desk.getLowStockItems()).toEqual([]);
  });
  it("R14-e: only the low items are listed, in the item order", () => {
    const desk = createRationDesk();
    fill(desk, { flour: 100, rice: 5, sugar: 100, daal: 100 }); // oil stays 0
    expect(desk.getLowStockItems()).toEqual(["rice", "oil"]);
  });
  it("R14-f: adding stock removes the low warning", () => {
    const desk = createRationDesk();
    fill(desk, { flour: 100, rice: 19, sugar: 100, oil: 100, daal: 100 });
    expect(desk.getLowStockItems()).toEqual(["rice"]);
    desk.addStock("rice", 1);
    expect(desk.getLowStockItems()).toEqual([]);
  });

  // R15
  it("R15-a: a refused negative add never makes stock negative", () => {
    const desk = createRationDesk();
    desk.addStock("flour", -5);
    expect(desk.getStock().flour).toBe(0);
  });
});
