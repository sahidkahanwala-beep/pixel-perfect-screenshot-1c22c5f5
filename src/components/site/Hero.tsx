import { useEffect, useState } from "react";
import { IMG, PHONE, PHONE_HREF } from "@/lib/site-data";
import { usePrefersReducedMotion } from "./use-in-view";

const SLIDES = [IMG.t03, IMG.t01, IMG.t04];

export function Hero() {
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);
  const reduced = usePrefersReducedMotion();
  useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [reduced]);
  return (
    <section id="top" className="relative h-svh min-h-[640px] overflow-hidden bg-onyx text-limestone">
      {SLIDES.map((s, n) => (
        <div key={s.src} className="absolute inset-0 transition-opacity duration-[1800ms]" style={{ opacity: n === i ? 1 : 0 }} aria-hidden={n !== i}>
          <img src={s.src} alt={s.alt} className={n === i ? "size-full object-cover animate-kenburns" : "size-full object-cover"}
            fetchPriority={n === 0 ? "high" : "low"} loading={n === 0 ? "eager" : "lazy"} />
        </div>
      ))}
      <div aria-hidden className="pointer-events-none absolute -inset-1/2 opacity-25 mix-blend-soft-light animate-wash" style={{ background: "var(--gradient-wash)" }} />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-onyx via-onyx/40 to-onyx/30" />
      <div className={"wrap relative flex h-full flex-col justify-end pb-28 md:pb-20 " + (ready ? "in-view" : "")}>
        <p className="label mb-6 text-bronze fade-up">[ St Asaph · North Wales ]</p>
        <h1 className="display max-w-[16ch]">
          <span className="line-mask"><span className="font-extrabold">North Wales Coast.</span></span>
          <span className="line-mask"><span className="font-light">Built to last.</span></span>
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 fade-up">
            <p className="text-limestone/85">Porcelain patios, outdoor living, decking, fencing and groundworks across St Asaph, Rhyl, Prestatyn and Denbigh. One team, from first dig to final walk-round.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="label bg-bronze px-7 py-4 text-onyx transition-colors hover:bg-limestone">Get a free quote</a>
              <a href={PHONE_HREF} className="label border border-limestone/50 px-7 py-4 transition-colors hover:border-bronze hover:text-bronze">Call {PHONE}</a>
            </div>
          </div>
          <div className="hidden flex-col items-end gap-4 md:col-span-6 md:flex">
            <span className="label text-limestone/70">[ Paving the way ]</span>
            <a href="#about" className="flex items-center gap-3 label text-limestone/70 hover:text-bronze">
              Scroll <span className="block h-10 w-px bg-bronze animate-scroll-cue" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
