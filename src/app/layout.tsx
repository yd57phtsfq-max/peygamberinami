import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "18 Ay iPhone | Vade Farksız iPhone Satış",
  description:
    "18 aya kadar vade farksız iPhone satışları. WhatsApp üzerinden anında teklif al.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-neutral-950 text-neutral-50 antialiased">
        <div className="min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  );
}

