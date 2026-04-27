import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cynthia Song",
  description: "software engineer & builder",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ colorScheme: "light", height: "100%" }}>
      <body style={{ height: "100%" }}>{children}</body>
    </html>
  );
}
