export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/5">
      <div className="container py-6 text-xs text-neutral-400 space-y-2">
        <div>
          İletişim: WhatsApp üzerinden 7/24 sorularınızı iletebilirsiniz.
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} 18 Ay iPhone. Tüm hakları saklıdır.</span>
          <div className="flex gap-4">
            <span className="underline underline-offset-2 decoration-neutral-600">
              KVKK Aydınlatma Metni (yakında)
            </span>
            <span className="underline underline-offset-2 decoration-neutral-600">
              Mesafeli Satış Sözleşmesi (yakında)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}




