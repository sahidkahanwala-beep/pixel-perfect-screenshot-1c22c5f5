import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { submitQuote } from "@/lib/quote.functions";
import { EMAIL, PHONE, PHONE_HREF, SERVICES, WHATSAPP } from "@/lib/site-data";
import { LevelLine, TwoWeight } from "./Reveal";

const field = "w-full border border-input bg-onyx/40 px-4 py-3.5 text-limestone placeholder:text-mist/70 outline-hidden focus:border-bronze";

export function Quote() {
  const submit = useServerFn(submitQuote);
  const [done, setDone] = useState(false);
  const m = useMutation({ mutationFn: (fd: FormData) => submit({ data: fd }), onSuccess: (r) => { if (r.ok) setDone(true); } });
  const onSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); m.mutate(new FormData(e.currentTarget)); };
  const failed = m.isError || m.data?.ok === false;
  return (
    <section id="quote" className="relative bg-onyx text-limestone section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <div className="wrap grid min-w-0 gap-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="min-w-0 lg:col-span-12">
          <p className="label mb-6 text-bronze">[ Free quote ]</p>
          <TwoWeight strong="Let's build" soft="your outdoor space." wrapperClassName="lg:max-w-[66%]" className="display-md" />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <dl className="border-t border-border">
            {[
              ["Phone", <a key="p" href={PHONE_HREF} className="hover:text-bronze">{PHONE}</a>],
              ["WhatsApp", <a key="w" href={WHATSAPP} target="_blank" rel="noreferrer" className="hover:text-bronze">Message us</a>],
              ["Email", <a key="e" href={`mailto:${EMAIL}`} className="break-all hover:text-bronze">{EMAIL}</a>],
              ["Based", "St Asaph, North Wales"],
              ["Hours", "Mon–Sat"],
            ].map(([k, v]) => (
              <div key={k as string} className="grid grid-cols-[110px_minmax(0,1fr)] border-b border-border py-4">
                <dt className="label pt-1 text-mist">{k}</dt><dd className="text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 bg-slate p-6 md:p-10 lg:col-span-7">
          {done ? (
            <div className="flex min-h-[420px] flex-col justify-center">
              <p className="label text-bronze">[ Received ]</p>
              <h3 className="mt-4 text-4xl font-extrabold [font-stretch:125%]">Thank you.</h3>
              <p className="mt-4 max-w-[46ch] text-limestone/80">Your request is with us. We'll be in touch to arrange a site visit. If it's urgent, call {PHONE}.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2"><span className="label text-mist">Name *</span><input name="name" required autoComplete="name" className={field} /></label>
              <label className="grid gap-2"><span className="label text-mist">Phone *</span><input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
              <label className="grid gap-2"><span className="label text-mist">Email *</span><input name="email" type="email" required autoComplete="email" className={field} /></label>
              <label className="grid gap-2"><span className="label text-mist">Town *</span><input name="town" required className={field} /></label>
              <label className="grid gap-2"><span className="label text-mist">Project type *</span>
                <select name="project_type" required defaultValue="" className={field}>
                  <option value="" disabled>Choose a service</option>
                  {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
                </select></label>
              <label className="grid gap-2"><span className="label text-mist">Budget range (optional)</span>
                <select name="budget" defaultValue="" className={field}>
                  <option value="">Not sure yet</option>
                  <option>Under £5,000</option><option>£5,000 – £15,000</option><option>£15,000 – £30,000</option><option>£30,000+</option>
                </select></label>
              <label className="grid gap-2 sm:col-span-2"><span className="label text-mist">Message *</span><textarea name="message" required rows={5} className={field} placeholder="Tell us about your garden and what you'd like done." /></label>
              <label className="grid gap-2 sm:col-span-2"><span className="label text-mist">Photo (optional)</span>
                <input name="photo" type="file" accept="image/*" className="text-sm text-limestone/80 file:mr-4 file:border file:border-bronze file:bg-transparent file:px-4 file:py-2 file:font-mono file:text-xs file:uppercase file:tracking-widest file:text-bronze" /></label>
              {failed && <p role="alert" className="text-destructive sm:col-span-2">Sorry, that didn't send. Please check your details or call {PHONE}.</p>}
              <button type="submit" disabled={m.isPending} className="label bg-bronze px-8 py-5 text-base text-onyx transition-colors hover:bg-limestone disabled:opacity-60 sm:col-span-2">
                {m.isPending ? "Sending…" : "Request my free quote"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
