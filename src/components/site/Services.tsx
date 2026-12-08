import { SERVICES } from "@/lib/site-data";
import { LevelLine, TwoWeight } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="relative bg-onyx text-limestone section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <div className="wrap">
        <p className="label mb-6 text-bronze">[ Services ]</p>
        <TwoWeight strong="Six trades." soft="One standard." className="display-md mb-16" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article key={s.title} tabIndex={0} className="group relative aspect-[3/4] overflow-hidden bg-slate outline-hidden focus-visible:ring-2 focus-visible:ring-bronze">
              <img src={s.img.src} alt={s.img.alt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] group-hover:scale-110 group-focus:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-onyx via-onyx/60 to-onyx/10" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <span className="label text-bronze">[ 0{i + 1} ]</span>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight [font-stretch:115%]">{s.title}</h3>
                <span className="mt-3 block h-px w-0 bg-bronze transition-all duration-700 group-hover:w-full group-focus:w-full" />
                <p className="mt-3 text-[15px] text-limestone/80">{s.line}</p>
                <ul className="grid max-h-0 overflow-hidden transition-all duration-700 group-hover:max-h-40 group-focus:max-h-40">
                  {s.bullets.map((b) => <li key={b} className="mt-2 text-sm text-limestone/90">— {b}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
