import { PHONE_HREF, WHATSAPP } from "@/lib/site-data";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-onyx/95 backdrop-blur-md md:hidden">
      <a href={PHONE_HREF} className="label py-4 text-center text-limestone">Call</a>
      <a href={WHATSAPP} target="_blank" rel="noreferrer" className="label border-x border-border py-4 text-center text-limestone">WhatsApp</a>
      <a href="#quote" className="label bg-bronze py-4 text-center text-onyx">Quote</a>
    </div>
  );
}
