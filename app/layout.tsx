import type { Metadata } from "next";
import { Menu } from "./menu";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ration Desk",
  description: "Monthly ration distribution for a welfare desk",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* The same top and menu on every screen (U1, U23). */}
        <header className="top">
          <div className="top-inner">
            <p className="brand">Ration Desk</p>
            <p className="brand-line">Monthly ration for families in need</p>
            <Menu />
          </div>
        </header>
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
