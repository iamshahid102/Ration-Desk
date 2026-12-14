import { describe, it, expect } from "vitest";
import { createRationDesk, maskCnic, AREAS } from "@/lib/ration-desk";

// Made-up data only.
const valid = {
  name: "Rashid Ali",
  cnic: "42101-1111111-1",
  phone: "03001234567",
  area: "Orangi",
  members: 4,
  income: 20000,
};

function register(overrides: Partial<Record<string, unknown>> = {}) {
  const desk = createRationDesk();
  const result = desk.registerFamily({ ...valid, ...overrides } as never);
  return { desk, result };
}

function expectRefused(overrides: Partial<Record<string, unknown>>) {
  const { desk, result } = register(overrides);
  expect(result.ok).toBe(false);
  expect(desk.getFamily(valid.cnic)).toBeUndefined();
}

describe("Feature 1: Families", () => {
  // R1
  it("R1-a: an empty name is refused", () => expectRefused({ name: "" }));
  it("R1-b: a name with only spaces is refused", () => expectRefused({ name: "   " }));
  it("R1-c: a valid name is accepted", () => {
    const { result } = register({ name: "Rashid Ali" });
    expect(result.ok).toBe(true);
  });

  // R2
  it("R2-a: a correct CNIC is accepted", () => {
    const { result } = register({ cnic: "42101-1234567-1" });
    expect(result.ok).toBe(true);
  });
  it("R2-b: a CNIC with 6 middle digits is refused", () => {
    const { desk, result } = register({ cnic: "42101-123456-1" });
    expect(result.ok).toBe(false);
    expect(desk.getFamily("42101-123456-1")).toBeUndefined();
  });
  it("R2-c: a CNIC without dashes is refused", () => {
    const { result } = register({ cnic: "4210112345671" });
    expect(result.ok).toBe(false);
  });
  it("R2-d: a CNIC with a space at the start is refused", () => {
    const { result } = register({ cnic: " 42101-1234567-1" });
    expect(result.ok).toBe(false);
  });
  it("R2-e: a CNIC with letters is refused", () => {
    const { result } = register({ cnic: "42101-12345ab-1" });
    expect(result.ok).toBe(false);
  });

  // R3
  it("R3-a: a phone with 10 digits is refused", () => expectRefused({ phone: "0300123456" }));
  it("R3-b: a phone with 11 digits starting with 03 is accepted", () => {
    const { result } = register({ phone: "03001234567" });
    expect(result.ok).toBe(true);
  });
  it("R3-c: a phone with 12 digits is refused", () => expectRefused({ phone: "030012345678" }));
  it("R3-d: a phone starting with 04 is refused", () => expectRefused({ phone: "04001234567" }));
  it("R3-e: a phone with a letter is refused", () => expectRefused({ phone: "0300123456a" }));

  // R4
  it("R4-a: all 5 areas are accepted", () => {
    const desk = createRationDesk();
    AREAS.forEach((area, i) => {
      const result = desk.registerFamily({ ...valid, cnic: `42101-000000${i}-1`, area });
      expect(result.ok).toBe(true);
    });
  });
  it("R4-b: an area that is not in the list is refused", () => expectRefused({ area: "Gulshan" }));
  it("R4-c: an area in small letters is refused", () => expectRefused({ area: "orangi" }));

  // R5
  it("R5-a: 1 member is accepted", () => {
    expect(register({ members: 1 }).result.ok).toBe(true);
  });
  it("R5-b: 20 members is accepted", () => {
    expect(register({ members: 20 }).result.ok).toBe(true);
  });
  it("R5-c: 0 members is refused", () => expectRefused({ members: 0 }));
  it("R5-d: 21 members is refused", () => expectRefused({ members: 21 }));
  it("R5-e: 2.5 members is refused", () => expectRefused({ members: 2.5 }));

  // R6
  it("R6-a: an income with paisa (8000.33) is refused", () => expectRefused({ income: 8000.33 }));
  it("R6-b: a negative income is refused", () => expectRefused({ income: -1 }));
  it("R6-c: an income of 0 is accepted and eligible", () => {
    const { result } = register({ income: 0 });
    expect(result).toMatchObject({ ok: true, status: "eligible" });
  });

  // R7
  it("R7-a: the same CNIC twice is refused and the first family stays", () => {
    const desk = createRationDesk();
    expect(desk.registerFamily({ ...valid, name: "Rashid Ali" }).ok).toBe(true);
    const second = desk.registerFamily({ ...valid, name: "Sara Khan" });
    expect(second.ok).toBe(false);
    expect(desk.getFamily(valid.cnic)).toMatchObject({ name: "Rashid Ali" });
  });

  // R8
  it("R8-a: 40,000 for 5 members (8,000 each) is eligible", () => {
    expect(register({ members: 5, income: 40000 }).result).toMatchObject({ ok: true, status: "eligible" });
  });
  it("R8-b: 40,001 for 5 members (just above 8,000) is review", () => {
    expect(register({ members: 5, income: 40001 }).result).toMatchObject({ ok: true, status: "review" });
  });
  it("R8-c: 60,000 for 5 members (12,000 each) is review", () => {
    expect(register({ members: 5, income: 60000 }).result).toMatchObject({ ok: true, status: "review" });
  });
  it("R8-d: 60,001 for 5 members (just above 12,000) is not eligible", () => {
    expect(register({ members: 5, income: 60001 }).result).toMatchObject({ ok: true, status: "not_eligible" });
  });
  it("R8-e: 8,000 for 1 member is eligible", () => {
    expect(register({ members: 1, income: 8000 }).result).toMatchObject({ ok: true, status: "eligible" });
  });
  it("R8-f: 8,001 for 1 member is review", () => {
    expect(register({ members: 1, income: 8001 }).result).toMatchObject({ ok: true, status: "review" });
  });
  it("R8-g: the saved family keeps its status", () => {
    const { desk } = register({ members: 3, income: 24000 });
    expect(desk.getFamily(valid.cnic)).toMatchObject({ name: "Rashid Ali", status: "eligible" });
  });

  // R9
  it("R9-a: a CNIC is masked in the middle", () => {
    expect(maskCnic("42101-1234567-1")).toBe("42101-*******-1");
  });
  it("R9-b: another CNIC is masked the same way", () => {
    expect(maskCnic("37405-7654321-9")).toBe("37405-*******-9");
  });

  // R10
  it("R10-a: a refusal gives a message and saves nothing", () => {
    const { desk, result } = register({ phone: "0300123456" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.length).toBeGreaterThan(0);
    expect(desk.getFamily(valid.cnic)).toBeUndefined();
  });
  it("R10-b: after a refusal the same CNIC can be registered correctly", () => {
    const desk = createRationDesk();
    expect(desk.registerFamily({ ...valid, phone: "123" }).ok).toBe(false);
    expect(desk.registerFamily(valid).ok).toBe(true);
    expect(desk.getFamily(valid.cnic)).toMatchObject({ name: "Rashid Ali" });
  });

  // D1, D2
  it("D1-a: saved data gives a new desk the same family", () => {
    const desk = createRationDesk();
    desk.registerFamily(valid);
    const saved = JSON.parse(JSON.stringify(desk.getData())); // like localStorage
    const again = createRationDesk(saved);
    expect(again.getFamily(valid.cnic)).toMatchObject({ name: "Rashid Ali", status: "eligible" });
  });
  it("D2-a: two desks do not share families", () => {
    const first = createRationDesk();
    const second = createRationDesk();
    first.registerFamily(valid);
    expect(second.getFamily(valid.cnic)).toBeUndefined();
  });
});
