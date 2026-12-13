import { Reveal } from './Reveal';

export function MissionVision() {
  return (
    <section
      id="mission-vision"
      className="bg-[#F8F7F2] border-b border-[#E8E5DD] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-18">
        <Reveal>
          <div className="border-b border-[#E8E5DD] pb-6">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-2">
              Institutional Mandate
            </p>
            <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl">
              Mission &amp; Vision
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#A88954]">
                01 · MISSION
              </p>
              <div className="mt-3 w-12 h-px bg-[#A88954]" aria-hidden="true" />
            </div>
            <div className="lg:col-span-8">
              <p className="font-serif text-xl sm:text-2xl text-[#252525] leading-relaxed max-w-[44ch]">
                To design, synthesize, and evaluate high-performance functional materials that address global energy sustainability challenges through rigorous academic research and high-precision testing.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="h-px bg-[#E8E5DD]" aria-hidden="true" />

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#84917D]">
                02 · VISION
              </p>
              <div className="mt-3 w-12 h-px bg-[#84917D]" aria-hidden="true" />
            </div>
            <div className="lg:col-span-8">
              <p className="font-serif text-xl sm:text-2xl text-[#252525] leading-relaxed max-w-[44ch]">
                To establish a global center of excellence spearheading the transition toward safe, high-energy-density, all-solid-state energy storage technologies.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
