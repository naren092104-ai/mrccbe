import { Reveal } from './Reveal';

export function MissionVision() {
  return (
    <section
      id="mission-vision"
      className="bg-white border-b border-[#D8E2EC] py-16 lg:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0878C9] mb-2">
              Institutional Mandate
            </p>
            <h2 className="font-serif font-bold text-[#073B70] text-2xl sm:text-3xl leading-tight">
              Mission &amp; Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#D8E2EC] bg-white">
            <article className="p-8 sm:p-10 border-b md:border-b-0 md:border-r border-[#D8E2EC]">
              <p className="text-xs font-mono tracking-wider uppercase text-[#0878C9] mb-3">
                01 · Our Mission
              </p>
              <h3 className="font-serif font-bold text-xl text-[#073B70] mb-4">
                Rigorous Synthesis &amp; Precision Evaluation
              </h3>
              <p className="text-base text-[#142233] leading-relaxed">
                To design, synthesize, and evaluate high-performance functional materials that address global energy sustainability challenges through rigorous academic research and high-precision testing.
              </p>
            </article>

            <article className="p-8 sm:p-10 bg-[#EAF6FF]/40">
              <p className="text-xs font-mono tracking-wider uppercase text-[#239447] mb-3">
                02 · Our Vision
              </p>
              <h3 className="font-serif font-bold text-xl text-[#073B70] mb-4">
                Global Excellence in Solid-State Energy Storage
              </h3>
              <p className="text-base text-[#142233] leading-relaxed">
                To establish a global center of excellence spearheading the transition toward safe, high-energy-density, all-solid-state energy storage technologies.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
