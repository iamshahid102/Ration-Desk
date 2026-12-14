/**
 * Ration Desk: the business rules.
 *
 * This file is the "contract". The lead's hidden tests call these exact names,
 * so keep every name, input and output below. You build the insides.
 *
 * Rules for this file:
 * - Only rules and data here. No React, no page code, no localStorage, no database.
 * - Every function returns a result. It never shows anything on the screen.
 */

export const AREAS = ["Naya Nazimabad", "Orangi", "Korangi", "Lyari", "Malir"] as const;
export const ITEMS = ["flour", "rice", "sugar", "oil", "daal"] as const;

export const LOW_STOCK_LEVEL = 20; // R14: below 20 is "running low"

/** R13: the packages, by family size. Small for 1 to 4 members, Large for 5 or more. */
export const PACKAGES: Record<"small" | "large", Record<Item, number>> = {
  small: { flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2 },
  large: { flour: 20, rice: 10, sugar: 4, oil: 4, daal: 4 },
};

export type Area = (typeof AREAS)[number];
export type Item = (typeof ITEMS)[number];
export type Status = "eligible" | "review" | "not_eligible";

/** What the volunteer types when registering a family. */
export type FamilyInput = {
  name: string;
  cnic: string; // like "42101-1234567-1"
  phone: string; // like "03001234567"
  area: string;
  members: number;
  income: number; // monthly income of the whole family, in rupees
};

export type Family = FamilyInput & { status: Status };

/** Every action returns { ok: true, ... } or { ok: false, error: "clear message" }. */
export type Fail = { ok: false; error: string };
export type Result<T = object> = ({ ok: true } & T) | Fail;

export type MonthlyReport = {
  familiesServed: number;
  byArea: Record<Area, number>; // every area, 0 if nobody was served there
  stockUsed: Record<Item, number>; // every item, 0 if none was used
  notServed: string[]; // CNICs of eligible families not served in this month, in the order they were registered
};

/** All saved data. The page saves this (for example in localStorage) and gives it back next time. */
export type DeskData = unknown;

export type RationDesk = {
  registerFamily(input: FamilyInput): Result<{ status: Status }>;
  getFamily(cnic: string): Family | undefined;
  addStock(item: string, quantity: number): Result;
  getStock(): Record<Item, number>;
  getLowStockItems(): Item[];
  distribute(cnic: string, date: string): Result<{ slip: string; package: Record<Item, number> }>; // date like "2026-12-14"
  getMonthlyReport(month: string): MonthlyReport; // month like "2026-12"
  getData(): DeskData;
};

/** The inside of one desk. Each desk keeps its own copy (D2). */
type DeskState = {
  families: Family[];
  stock: Record<Item, number>;
  rations: Ration[];
  lastSlip: number;
};

/** One ration that was given. Saved with the month and area, so the report (Feature 4) is simple. */
type Ration = {
  slip: string;
  cnic: string;
  date: string;
  month: string;
  area: Area;
  package: Record<Item, number>;
};

const CNIC_PATTERN = /^\d{5}-\d{7}-\d$/; // R2
const PHONE_PATTERN = /^03\d{9}$/; // R3

function emptyState(): DeskState {
  return {
    families: [],
    stock: { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 },
    rations: [],
    lastSlip: 0,
  };
}

/** Reads saved data back into a desk state. Bad or missing data gives an empty desk. */
function stateFrom(saved: DeskData): DeskState {
  const base = emptyState();
  if (!saved || typeof saved !== "object") return base;
  const data = saved as Partial<DeskState>;
  return {
    families: Array.isArray(data.families) ? data.families : base.families,
    stock: { ...base.stock, ...(data.stock ?? {}) },
    rations: Array.isArray(data.rations) ? data.rations : base.rations,
    lastSlip: typeof data.lastSlip === "number" ? data.lastSlip : 0,
  };
}

/** R9: hides the middle 7 digits of a CNIC. */
export function maskCnic(cnic: string): string {
  return cnic.replace(/^(\d{5})-\d{7}-(\d)$/, "$1-*******-$2");
}

function fail(error: string): Fail {
  return { ok: false, error };
}

/** R8: status from income per person, using whole numbers only (no rounding). */
function statusFor(income: number, members: number): Status {
  if (income <= 8000 * members) return "eligible";
  if (income <= 12000 * members) return "review";
  return "not_eligible";
}

/** D3: true only for a real date written like 2026-12-14. */
function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const [year, month, day] = date.split("-").map(Number);
  const real = new Date(Date.UTC(year, month - 1, day));
  return real.getUTCFullYear() === year && real.getUTCMonth() === month - 1 && real.getUTCDate() === day;
}

/** R13: the package for a family size. Used by Feature 3 later. */
export function packageFor(members: number): Record<Item, number> {
  const familyPackage = members >= 5 ? PACKAGES.large : PACKAGES.small;
  return { ...familyPackage }; // a copy, so a caller cannot change the table
}

/** R26, R9: the monthly report as CSV text, with masked CNICs. It only builds text. */
export function reportToCsv(month: string, report: MonthlyReport): string {
  const lines: string[] = [];

  lines.push(`Month,${month}`);
  lines.push(`Families served,${report.familiesServed}`);
  lines.push("");

  lines.push("Area,Families served");
  for (const area of AREAS) lines.push(`${area},${report.byArea[area] ?? 0}`);
  lines.push("");

  lines.push("Item,Stock used");
  for (const item of ITEMS) lines.push(`${item},${report.stockUsed[item] ?? 0}`);
  lines.push("");

  lines.push("Eligible families not served");
  for (const cnic of report.notServed) lines.push(maskCnic(cnic)); // R9: masked only

  return lines.join("\n");
}

/**
 * Makes a desk. With saved data (from getData), it continues from that data.
 * Each desk keeps its own data: two desks never share families, stock or slips.
 */
export function createRationDesk(saved?: DeskData): RationDesk {
  const state = stateFrom(saved);

  return {
    registerFamily(input) {
      const name = typeof input?.name === "string" ? input.name.trim() : ""; // R1
      if (name === "") return fail("Please enter the name of the head of the family.");

      const cnic = typeof input?.cnic === "string" ? input.cnic : "";
      if (!CNIC_PATTERN.test(cnic)) {
        return fail("CNIC must look like 42101-1234567-1 (5 digits, dash, 7 digits, dash, 1 digit).");
      }

      const phone = typeof input?.phone === "string" ? input.phone : "";
      if (!PHONE_PATTERN.test(phone)) {
        return fail("Phone must be 11 digits and start with 03, like 03001234567.");
      }

      const area = input?.area;
      if (!AREAS.includes(area as Area)) {
        return fail(`Area must be one of: ${AREAS.join(", ")}.`);
      }

      const members = input?.members;
      if (typeof members !== "number" || !Number.isInteger(members) || members < 1 || members > 20) {
        return fail("Family members must be a whole number from 1 to 20.");
      }

      const income = input?.income;
      if (typeof income !== "number" || !Number.isInteger(income) || income < 0) {
        return fail("Monthly income must be a whole number of rupees (0 or more).");
      }

      if (state.families.some((family) => family.cnic === cnic)) {
        return fail("This CNIC is already registered."); // R7
      }

      const family: Family = {
        name,
        cnic,
        phone,
        area: area as Area,
        members,
        income,
        status: statusFor(income, members), // R8
      };
      state.families.push(family);
      return { ok: true, status: family.status };
    },

    getFamily(cnic) {
      return state.families.find((family) => family.cnic === cnic);
    },

    // R12: the item must be one of the 5 and the quantity a whole number above 0.
    addStock(item, quantity) {
      const name = typeof item === "string" ? item : "";
      if (!ITEMS.includes(name as Item)) {
        return fail(`The item must be one of: ${ITEMS.join(", ")}.`);
      }
      if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity <= 0) {
        return fail("Quantity must be a whole number above 0.");
      }
      state.stock[name as Item] += quantity; // R12, R15: a refused add never gets here
      return { ok: true };
    },

    // R11: a copy of the stock of all 5 items.
    getStock() {
      return { ...state.stock };
    },

    // R14: the low items, in the order of ITEMS.
    getLowStockItems() {
      return ITEMS.filter((item) => state.stock[item] < LOW_STOCK_LEVEL);
    },

    /**
     * R15 to R21, O1, D3: gives one ration, or refuses at the first failing check.
     * Nothing is changed until every check has passed.
     */
    distribute(cnic, date) {
      if (typeof date !== "string" || !isValidDate(date)) {
        return fail("This date is not valid. Use YYYY-MM-DD."); // D3
      }

      const family = state.families.find((one) => one.cnic === cnic);
      if (!family) return fail("This family is not registered."); // R17

      if (family.status === "review") {
        return fail("This family needs a supervisor to check it. No ration yet."); // R16
      }
      if (family.status !== "eligible") {
        return fail("This family is not eligible for ration."); // R16
      }

      const month = date.slice(0, 7); // R18: the calendar month, like 2026-12
      if (state.rations.some((ration) => ration.cnic === cnic && ration.month === month)) {
        return fail("This family already received ration this month."); // R18, O1
      }

      const familyPackage = packageFor(family.members); // R19
      const short = ITEMS.some((item) => state.stock[item] < familyPackage[item]);
      if (short) return fail("Not enough stock for this package."); // R19, R15

      // Every check passed, so the change happens now, in one step.
      for (const item of ITEMS) state.stock[item] -= familyPackage[item]; // R20, R15

      state.lastSlip += 1; // R21
      const slip = `SLIP-${String(state.lastSlip).padStart(4, "0")}`;
      state.rations.push({
        slip,
        cnic,
        date,
        month,
        area: family.area as Area,
        package: { ...familyPackage },
      });

      return { ok: true, slip, package: { ...familyPackage } };
    },

    /** R22 to R25: a report for one month (like 2026-12). It only reads the data. */
    getMonthlyReport(month) {
      const inMonth = state.rations.filter((ration) => ration.month === month);

      const byArea = {} as Record<Area, number>; // R23: every area, 0 if nobody came
      for (const area of AREAS) byArea[area] = 0;
      for (const ration of inMonth) byArea[ration.area] += 1;

      const stockUsed = {} as Record<Item, number>; // R24: every item, 0 if none was used
      for (const item of ITEMS) stockUsed[item] = 0;
      for (const ration of inMonth) {
        for (const item of ITEMS) stockUsed[item] += ration.package[item] ?? 0;
      }

      const notServed = state.families
        .filter((family) => family.status === "eligible") // R25: only eligible families
        .filter((family) => !inMonth.some((ration) => ration.cnic === family.cnic))
        .map((family) => family.cnic); // in the order they were registered

      return { familiesServed: inMonth.length, byArea, stockUsed, notServed };
    },

    // D1: a copy, ready to save (for example in localStorage).
    getData() {
      return {
        families: state.families.map((family) => ({ ...family })),
        stock: { ...state.stock },
        rations: state.rations.map((ration) => ({ ...ration })),
        lastSlip: state.lastSlip,
      };
    },
  };
}
