import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Landing Page",
  description: "Landing page with dashboard, berita, and profil",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
