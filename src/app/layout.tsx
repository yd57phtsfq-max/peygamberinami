import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEVENT GSM | Premium Telefon Satisi",
  description:
    "LEVENT GSM ile premium telefonlarda seffaf satis sureci, hizli destek ve guvenilir teslimat.",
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

