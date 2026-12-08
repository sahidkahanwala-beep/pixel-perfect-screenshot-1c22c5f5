import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/lib/site-data";
import { BeforeAfter } from "./BeforeAfter";
import { LevelLine, TwoWeight } from "./Reveal";

function Gallery({ cs, onClose }: { cs: CaseStudy; onClose: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((v) => (v + 1) % cs.images.length);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + cs.images.length) % cs.images.length);
    };
    window.addEventListener("keydown", f); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", f); document.body.style.overflow = ""; };
  }, [cs, onClose]);
  const img = cs.images[i];
  return (
    <div role="dialog" aria-modal="true" aria-label={`${cs.title} gallery`} className="fixed inset-0 z-[60] flex flex-col bg-onyx text-limestone">
      <div className="wrap flex h-20 items-center justify-between">
        <span className="label text-bronze">{cs.title} · 0{i + 1}/0{cs.images.length}</span>
        <button type="button" onClick={onClose} aria-label="Close gallery"><X className="size-7" /></button>
      </div>
      <div className="relative flex-1 px-5 pb-6">
        {img && <img src={img.src} alt={img.alt} className="mx-auto size-full object-contain" />}
      </div>
      <div className="wrap flex justify-between pb-8 label">
        <button type="button" onClick={() => setI((v) => (v - 1 + cs.images.length) % cs.images.length)} className="hover:text-bronze">← Prev</button>
        <button type="button" onClick={() => setI((v) => (v + 1) % cs.images.length)} className="hover:text-bronze">Next →</button>
      </div>
    </div>
  );
}

export function CaseStudies() {
  const [idx, setIdx] = useState(0);
  const [thumb, setThumb] = useState(0);
  const [gallery, setGallery] = useState(false);
  const touch = useRef<number | null>(null);
  const cs = CASE_STUDIES[idx] ?? CASE_STUDIES[0]!;
  const go = (d: number) => { setIdx((v) => (v + d + CASE_STUDIES.length) % CASE_STUDIES.length); setThumb(0); };
  const main = cs.images[thumb] ?? cs.images[0]!;
  return (
    <section id="projects" className="relative bg-limestone text-onyx section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <div className="wrap">
        <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label mb-6 text-bronze-deep">[ Case studies ]</p>
            <TwoWeight strong="Recent work." soft="Real gardens, North Wales." className="display-md" />
          </div>
          <div className="flex items-center gap-6 label md:col-span-4 md:justify-end">
            <button type="button" onClick={() => go(-1)} className="hover:text-bronze-deep">← Prev</button>
            <span className="text-bronze-deep">0{idx + 1} / 0{CASE_STUDIES.length}</span>
            <button type="button" onClick={() => go(1)} className="hover:text-bronze-deep">Next →</button>
          </div>
        </div>
        <div key={idx} className="grid gap-10 lg:grid-cols-12 lg:gap-8"
          onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => { const s = touch.current; const x = e.changedTouches[0]?.clientX; if (s !== null && x !== undefined && Math.abs(x - s) > 50) go(x < s ? 1 : -1); touch.current = null; }}>
          <div className="lg:col-span-7">
            <button type="button" onClick={() => setGallery(true)} className="block w-full overflow-hidden" aria-label={`Open ${cs.title} gallery`}>
              <img src={main.src} alt={main.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-[1.02]" />
            </button>
            {cs.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {cs.images.map((im, n) => (
                  <button key={im.src} type="button" onClick={() => setThumb(n)} aria-label={`Show image ${n + 1}`} className={"overflow-hidden border-2 " + (n === thumb ? "border-bronze" : "border-transparent opacity-70 hover:opacity-100")}>
                    <img src={im.src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col lg:col-span-5 lg:pl-8">
            <span className="label inline-block self-start border border-bronze-deep px-3 py-1.5 text-bronze-deep">{cs.tag}</span>
            <h3 className="mt-6 text-4xl font-extrabold leading-none [font-stretch:125%] tracking-[-0.02em] md:text-5xl">{cs.title}</h3>
            <p className="mt-6 text-mist-deep">{cs.story}</p>
            <ul className="mt-8 border-t border-onyx/15">
              {cs.facts.map((f) => (
                <li key={f} className="flex gap-4 border-b border-onyx/15 py-3 text-[15px]"><span className="text-bronze-deep">—</span>{f}</li>
              ))}
            </ul>
            {cs.beforeAfter && (
              <div className="mt-8">
                <p className="label mb-3 text-mist-deep">Drag to compare</p>
                <BeforeAfter before={cs.beforeAfter.before} after={cs.beforeAfter.after} />
              </div>
            )}
            <button type="button" onClick={() => setGallery(true)} className="label mt-8 self-start border-b border-bronze-deep pb-1 text-onyx hover:text-bronze-deep">View project →</button>
          </div>
        </div>
      </div>
      {gallery && <Gallery cs={cs} onClose={() => setGallery(false)} />}
    </section>
  );
}
