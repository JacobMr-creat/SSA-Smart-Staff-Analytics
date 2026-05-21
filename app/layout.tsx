import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SSA Smart Staff Analytics",
  description: "Web version of SSA HR automation system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
