import { useEffect, useRef, useState } from "react";
import { LevelLine, TwoWeight } from "./Reveal";

const STEPS = [
  { t: "Site visit & ideas", d: "We walk the garden with you, measure up and talk through what's possible." },
  { t: "Written fixed quote", d: "A clear, itemised price in writing. No surprises, no obligation." },
  { t: "Groundworks & build", d: "Our own team digs, builds and finishes, keeping the site clean and tidy." },
  { t: "Final walk-round & handover", d: "We walk it together and only sign off when you're happy." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      setP(Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.35))));
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section className="relative bg-limestone text-onyx section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <div className="wrap">
        <p className="label mb-6 text-bronze-deep">[ How we work ]</p>
        <TwoWeight strong="Four stages." soft="No loose ends." className="display-md mb-20" />
        <div ref={ref} className="relative">
          <div className="absolute left-[7px] top-0 h-full w-px bg-onyx/15 md:left-0 md:top-[7px] md:h-px md:w-full" />
          <div className="absolute left-[7px] top-0 w-px bg-bronze-deep md:left-0 md:top-[7px] md:h-px max-md:!w-px md:!h-px" style={{ height: `${p * 100}%`, width: `${p * 100}%` }} />
          <ol className="grid gap-12 md:grid-cols-4 md:gap-8">
            {STEPS.map((s, i) => {
              const on = p >= i / STEPS.length + 0.05;
              return (
                <li key={s.t} className="relative pl-10 md:pl-0 md:pt-12">
                  <span className={"absolute left-0 top-1 size-[15px] rounded-full border-2 transition-colors duration-500 md:top-0 " + (on ? "border-bronze-deep bg-bronze-deep" : "border-onyx/30 bg-limestone")} />
                  <span className="label text-bronze-deep">0{i + 1}</span>
                  <h3 className="mt-3 text-2xl font-extrabold leading-tight [font-stretch:115%]">{s.t}</h3>
                  <p className="mt-3 text-mist-deep">{s.d}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
