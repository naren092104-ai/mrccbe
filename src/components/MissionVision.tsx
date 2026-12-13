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
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-6 h-px bg-[#A88954]" aria-hidden="true" />
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954]">
                Institutional Mandate
              </p>
            </div>
            <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl">
              Mission &amp; Vision
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="rounded-[8px] bg-[#1E3A2F] border border-[#14271F] p-8 sm:p-10 text-[#F8F7F2] flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#C8A464]">
                  01 · MISSION
                </p>
                <div className="mt-3 mb-6 w-12 h-px bg-[#C8A464]" aria-hidden="true" />
                <p className="font-serif text-xl sm:text-2xl text-[#FFFFFF] leading-relaxed">
                  To design, synthesize, and evaluate high-performance functional materials that address global energy sustainability challenges through rigorous academic research and high-precision testing.
                </p>
              </div>
            </article>

            <article className="rounded-[8px] bg-[#FFFFFF] border border-[#E8E5DD] p-8 sm:p-10 text-[#252525] flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#A88954]">
                  02 · VISION
                </p>
                <div className="mt-3 mb-6 w-12 h-px bg-[#A88954]" aria-hidden="true" />
                <p className="font-serif text-xl sm:text-2xl text-[#252525] leading-relaxed">
                  To establish a global center of excellence spearheading the transition toward safe, high-energy-density, all-solid-state energy storage technologies.
                </p>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
