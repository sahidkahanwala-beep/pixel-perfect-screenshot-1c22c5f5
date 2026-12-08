import { useState } from "react";
import { LevelLine } from "./Reveal";

const REVIEWS = [
  { q: "Customer review – to be added", n: "Customer name", t: "Town" },
  { q: "Customer review – to be added", n: "Customer name", t: "Town" },
  { q: "Customer review – to be added", n: "Customer name", t: "Town" },
];

export function Reviews() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i] ?? REVIEWS[0]!;
  return (
    <section className="relative bg-limestone text-onyx section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <div className="wrap">
        <p className="label mb-10 text-bronze-deep">[ What customers say ]</p>
        <blockquote className="max-w-[22ch] text-[clamp(32px,4.5vw,68px)] font-light italic leading-[1.05] tracking-[-0.02em] [font-stretch:115%]">
          “{r.q}”
        </blockquote>
        <p className="label mt-8 text-mist-deep">{r.n} · {r.t}</p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-onyx/15 pt-6 label">
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => setI((v) => (v - 1 + REVIEWS.length) % REVIEWS.length)} className="hover:text-bronze-deep">← Prev</button>
            <span className="text-bronze-deep">0{i + 1} / 0{REVIEWS.length}</span>
            <button type="button" onClick={() => setI((v) => (v + 1) % REVIEWS.length)} className="hover:text-bronze-deep">Next →</button>
          </div>
          <a href="#" className="border-b border-bronze-deep pb-1 hover:text-bronze-deep">Leave us a Google review →</a>
        </div>
      </div>
    </section>
  );
}
