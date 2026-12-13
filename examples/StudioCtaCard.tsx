import { HarmonicField } from "../src/index.ts";

export function StudioCtaCard() {
  return (
    <section className="relative overflow-hidden rounded-[20px] border border-[#1a1920] bg-[#060608] p-8 sm:p-11">
      <HarmonicField preset="obsidian" lines={22} steps={72} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060608]/92 via-[#060608]/55 to-transparent"
      />
      <div className="relative z-10 max-w-xl">
        <h2 className="text-3xl font-normal tracking-tight text-[#f2efe9] sm:text-5xl">
          Big idea? <span className="block text-[#b8a6ff]">You know where to find us.</span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/65">
          Tell us what you are building and where it stalls today.
        </p>
      </div>
    </section>
  );
}
