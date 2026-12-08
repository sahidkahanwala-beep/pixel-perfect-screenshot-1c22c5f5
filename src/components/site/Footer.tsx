import { EMAIL, PHONE, PHONE_HREF, TOWNS, WHATSAPP } from "@/lib/site-data";

function OutlineMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M90 230 V40 H330 V120" />
      <path d="M60 250 H340" />
      <rect x="70" y="200" width="150" height="35" rx="17" />
      <path d="M80 200 V160 H160 L175 200" /><path d="M110 160 V130 H150 V160" />
      <path d="M160 170 L240 90 L300 70 L310 90 L250 115 L190 185" />
      <path d="M300 70 L340 140 L300 175 L285 150 L315 130" />
      <path d="M250 250 L280 205 L320 215 L350 250" />
    </svg>
  );
}

export function Footer() {
  const col = "label mb-6 text-bronze";
  const link = "block py-1.5 text-limestone/80 hover:text-bronze";
  return (
    <footer className="relative overflow-hidden bg-onyx pb-28 pt-32 text-limestone md:pb-10">
      <OutlineMark className="pointer-events-none absolute -bottom-10 left-1/2 w-[140%] max-w-[1600px] -translate-x-1/2 text-bronze opacity-[0.12] md:w-[95%]" />
      <div className="wrap relative">
        <p className="display font-extrabold">TGM<span className="font-light"> — Paving the way.</span></p>
        <div className="mt-20 grid gap-12 border-t border-border pt-12 sm:grid-cols-3">
          <div><p className={col}>We are TGM</p>
            {[["About", "#about"], ["Projects", "#projects"], ["Services", "#services"], ["Areas", "#areas"], ["Quote", "#quote"]].map(([l, h]) => <a key={l} href={h} className={link}>{l}</a>)}
          </div>
          <div><p className={col}>Contact</p>
            <a href={PHONE_HREF} className={link}>{PHONE}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className={link}>WhatsApp</a>
            <a href={`mailto:${EMAIL}`} className={link + " break-all"}>{EMAIL}</a>
            <p className="py-1.5 text-limestone/80">St Asaph, North Wales LL17</p>
          </div>
          <div><p className={col}>Areas</p>
            <div className="grid grid-cols-2">{TOWNS.map((t) => <span key={t.name} className="py-1.5 text-limestone/80">{t.name}</span>)}</div>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-border pt-6 label text-mist sm:flex-row">
          <span>© 2026 TGM Groundworks &amp; Landscaping Ltd · Paving the way.</span>
          <a href="#" className="hover:text-bronze">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
