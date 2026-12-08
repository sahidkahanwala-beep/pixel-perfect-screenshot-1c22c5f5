import { lazy, Suspense, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { TOWNS } from "@/lib/site-data";
import { LevelLine, TwoWeight } from "./Reveal";

const MapView = lazy(() => import("./MapView"));

export function Areas() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="areas" className="relative bg-onyx text-limestone section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <div className="wrap grid min-w-0 gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="min-w-0 lg:col-span-12">
          <p className="label mb-6 text-bronze">[ Areas we cover ]</p>
          <TwoWeight strong="Based in St Asaph." soft="Working across the coast." wrapperClassName="lg:max-w-[66%]" className="display-md" />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <ol className="border-t border-border">
            {TOWNS.map((t, i) => (
              <li key={t.name} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
                className={"flex items-baseline gap-5 border-b border-border py-4 transition-colors " + (active === i ? "text-bronze" : "")}>
                <span className="label w-6 text-bronze">{i + 1}</span>
                <span className="text-2xl font-semibold [font-stretch:115%]">{t.name}</span>
                {t.base && <span className="label ml-auto text-mist">Base</span>}
              </li>
            ))}
          </ol>
        </div>
        <div className="h-[420px] overflow-hidden border border-border bg-slate lg:col-span-7 lg:h-auto lg:min-h-[620px]">
          <ClientOnly fallback={<div className="size-full" />}>
            <Suspense fallback={<div className="size-full" />}>
              <MapView active={active} onHover={setActive} />
            </Suspense>
          </ClientOnly>
        </div>
      </div>
    </section>
  );
}
