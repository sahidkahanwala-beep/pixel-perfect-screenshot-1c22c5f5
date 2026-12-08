import { Reveal, LevelLine } from "./Reveal";

export function GiantNumber() {
  return (
    <section className="relative overflow-hidden bg-onyx text-limestone section-pad">
      <LevelLine className="absolute inset-x-0 top-0" />
      <Reveal className="wrap text-center">
        <p className="label mb-6 text-bronze fade-up">[ Our promise ]</p>
        <div className="fade-up outline-num font-extrabold leading-none [font-stretch:125%] text-[clamp(120px,26vw,420px)] tracking-[-0.04em]">100%</div>
        <p className="fade-up mx-auto mt-8 max-w-[34ch] text-xl text-limestone/85 md:text-2xl font-light">Free, no-obligation quotes. Fixed written prices. Clean, tidy sites.</p>
      </Reveal>
    </section>
  );
}
