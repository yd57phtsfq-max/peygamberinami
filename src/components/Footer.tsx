export function Footer() {
  return (
    <footer className="mt-10 border-t border-cyan-200/10 bg-[#060913]">
      <div className="container space-y-2 py-6 text-xs text-slate-400">
        <div>
          Iletisim: WhatsApp uzerinden sorularinizi hizli sekilde
          iletebilirsiniz.
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} LEVENT GSM. Tum haklari saklidir.</span>
          <div className="flex gap-4">
            <span className="underline decoration-slate-600 underline-offset-2">
              KVKK Aydinlatma Metni (yakinda)
            </span>
            <span className="underline decoration-slate-600 underline-offset-2">
              Mesafeli Satis Sozlesmesi (yakinda)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}




