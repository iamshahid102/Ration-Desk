import Link from "next/link";

/** The menu on every page. */
export function Menu() {
  return (
    <nav style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
      <Link href="/">Home</Link>
      <Link href="/families">Families</Link>
      <Link href="/stock">Stock</Link>
      <Link href="/distribution">Distribution</Link>
      <Link href="/report">Report</Link>
    </nav>
  );
}
