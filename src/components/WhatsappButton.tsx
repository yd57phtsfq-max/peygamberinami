"use client";

import { buildWhatsappUrl } from "@/lib/whatsapp";

type Props = {
  message: string;
  label?: string;
  variant?: "primary" | "outline";
  fullWidth?: boolean;
};

export function WhatsappButton({
  message,
  label = "WhatsApp’tan Yaz",
  variant = "primary",
  fullWidth = true,
}: Props) {
  const href = buildWhatsappUrl(message);

  const base =
    "inline-flex items-center justify-center gap-1 rounded-full text-sm font-semibold transition-all active:scale-[0.97]";
  const styles =
    variant === "primary"
      ? "bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/40 hover:bg-amber-400"
      : "border border-amber-500/40 text-amber-300 hover:bg-amber-500/10";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${fullWidth ? "w-full py-3" : "px-4 py-2"}`}
    >
      <span>{label}</span>
    </a>
  );
}




