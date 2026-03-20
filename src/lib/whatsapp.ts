const RAW_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+905354912628";

export function getWhatsappNumberDigits() {
  return RAW_WHATSAPP_NUMBER.replace(/\D/g, "");
}

export function buildWhatsappUrl(message: string) {
  const digits = getWhatsappNumberDigits();
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}




