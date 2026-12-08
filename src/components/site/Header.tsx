import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LOGO, NAV } from "@/lib/site-data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500", scrolled || open ? "bg-onyx/95 backdrop-blur-md border-b border-border" : "bg-transparent")}>
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img src={LOGO} alt="TGM Groundworks & Landscaping logo" width={44} height={44} className="size-11 shrink-0 rounded-full" />
          <span className="truncate text-sm font-semibold tracking-wide text-limestone [font-stretch:110%]">TGM Groundworks &amp; Landscaping</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="label text-limestone/80 transition-colors hover:text-bronze">{n.label}</a>
          ))}
        </nav>
        <a href="#quote" className="label hidden border border-bronze px-5 py-3 text-bronze transition-colors hover:bg-bronze hover:text-onyx lg:inline-block">Get a free quote</a>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="text-limestone lg:hidden">
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 top-20 z-40 flex flex-col justify-between bg-onyx px-5 pb-28 pt-10 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {NAV.map((n, i) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-border pb-4 text-4xl font-extrabold text-limestone [font-stretch:125%]">
                <span className="label text-bronze">0{i + 1}</span>{n.label}
              </a>
            ))}
          </nav>
          <a href="#quote" onClick={() => setOpen(false)} className="label bg-bronze px-6 py-4 text-center text-onyx">Get a free quote</a>
        </div>
      )}
    </header>
  );
}
