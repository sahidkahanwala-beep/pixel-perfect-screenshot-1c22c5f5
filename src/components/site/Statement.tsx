import { useEffect, useState } from "react";
import { IMG } from "@/lib/site-data";
import { LevelLine, Reveal, TwoWeight } from "./Reveal";
import { useInView, usePrefersReducedMotion } from "./use-in-view";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const reduced = usePrefersReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) { setV(to); return; }
    const start = performance.now(); let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1800);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduced]);
  return <span ref={ref}>{v}{suffix}</span>;
}

const STRIP = [IMG.t02, IMG.tier01, IMG.fenceAfter, IMG.path01];

export function Statement() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (paused || reduced) return;
    const t = setInterval(() => setIdx((v) => (v + 1) % STRIP.length), 4500);
    return () => clearInterval(t);
  }, [paused, reduced]);
  const go = (d: number) => { setPaused(true); setIdx((v) => (v + d + STRIP.length) % STRIP.length); };
  return (
    <section id="about" className="relative bg-limestone text-onyx section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <div className="wrap">
        <div className="grid w-full min-w-0 grid-cols-12 gap-x-5 gap-y-12 md:gap-x-8">
          <p className="label col-span-12 text-bronze-deep">[ About TGM ]</p>
          <TwoWeight strong="One team." soft="Every stage of your garden."
            wrapperClassName="col-span-12 desk:col-span-7 self-end"
            className="font-display [font-stretch:125%] tracking-[-0.02em] text-[clamp(36px,9vw,52px)]/[0.98] md:text-[clamp(44px,5.2vw,96px)]/[0.98]" />
          <Reveal className="col-span-12 grid min-w-0 grid-cols-1 self-end md:max-desk:grid-cols-3 desk:col-span-4 desk:col-start-9">
            {[{ n: 6, s: "", l: "Core services" }, { n: 8, s: "+", l: "Towns covered" }, { n: 1, s: "", l: "Team, start to finish" }].map((x, k) => (
              <div key={x.l} className={"fade-up min-w-0 border-mist/30 py-5 " + (k ? "border-t md:max-desk:border-t-0 md:max-desk:border-l md:max-desk:pl-8" : "md:max-desk:pr-8")}>
                <div className="font-extrabold leading-none text-bronze-deep [font-stretch:125%] text-[clamp(48px,6vw,80px)]"><CountUp to={x.n} suffix={x.s} /></div>
                <div className="label mt-3 text-mist-deep">{x.l}</div>
              </div>
            ))}
          </Reveal>
        </div>
        <div className="mt-12">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[21/9]">
            {STRIP.map((s, n) => (
              <img key={s.src} src={s.src} alt={s.alt} loading={n === 0 ? "lazy" : "eager"} className="absolute inset-0 size-full object-cover transition-opacity duration-1000" style={{ opacity: n === idx ? 1 : 0 }} />
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between label text-mist-deep">
            <span>0{idx + 1} / 0{STRIP.length}</span>
            <div className="flex gap-6">
              <button type="button" onClick={() => setPaused(!paused)} className="hover:text-bronze-deep">{paused ? "Play" : "Pause"}</button>
              <button type="button" onClick={() => go(-1)} className="hover:text-bronze-deep">← Prev</button>
              <button type="button" onClick={() => go(1)} className="hover:text-bronze-deep">Next →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
