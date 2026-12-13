import { Reveal } from './Reveal';

export function MissionVision() {
  return (
    <section
      id="mission-vision"
      className="bg-[#F4F7FA] border-b border-[#DDE5EE] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        <Reveal>
          <div className="border-b border-[#DDE5EE] pb-6">
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-2">
              Institutional Mandate
            </p>
            <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl">
              Mission &amp; Vision
            </h2>
          </div>
        </Reveal>

        {/* Editorial Section 01: Mission */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#1477B8]">
                01 · INSTITUTIONAL MISSION
              </p>
              <div className="mt-3 w-12 h-[2px] bg-[#00A6C7]" aria-hidden="true" />
            </div>
            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#061D35] leading-snug">
                Rigorous Synthesis &amp; Precision Electrochemical Evaluation
              </h3>
              <p className="text-base sm:text-lg text-[#4A5B6E] leading-relaxed max-w-[64ch]">
                To design, synthesize, and evaluate high-performance functional materials that address global energy sustainability challenges through rigorous academic research and high-precision electrochemical testing.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="h-px bg-[#DDE5EE]" aria-hidden="true" />

        {/* Editorial Section 02: Vision */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#092D50]">
                02 · INSTITUTIONAL VISION
              </p>
              <div className="mt-3 w-12 h-[2px] bg-[#092D50]" aria-hidden="true" />
            </div>
            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#061D35] leading-snug">
                Spearheading Safe, All-Solid-State Energy Storage
              </h3>
              <p className="text-base sm:text-lg text-[#4A5B6E] leading-relaxed max-w-[64ch]">
                To establish a global center of excellence spearheading the transition toward safe, high-energy-density, all-solid-state energy storage and clean hydrogen technologies—while cultivating the next generation of materials scientists.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
