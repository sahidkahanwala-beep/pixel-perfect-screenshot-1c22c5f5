import { useRef, useState } from "react";
import type { Img } from "@/lib/site-data";

export function BeforeAfter({ before, after }: { before: Img; after: Img }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const move = (x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
  };
  return (
    <div ref={box} className="relative aspect-[4/3] select-none overflow-hidden touch-pan-y"
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => { if (e.buttons) move(e.clientX); }}>
      <img src={after.src} alt={after.alt} loading="lazy" className="absolute inset-0 size-full object-cover" draggable={false} />
      <img src={before.src} alt={before.alt} loading="lazy" className="absolute inset-0 size-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} draggable={false} />
      <span className="label absolute left-3 top-3 bg-onyx/80 px-2 py-1 text-limestone">Before</span>
      <span className="label absolute right-3 top-3 bg-bronze px-2 py-1 text-onyx">After</span>
      <div className="absolute inset-y-0 w-px bg-bronze" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bronze text-onyx label">↔</div>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Before and after comparison" className="absolute inset-x-0 bottom-0 h-8 w-full opacity-0" />
    </div>
  );
}
