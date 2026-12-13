import { Reveal } from './Reveal';

export function MissionVision() {
  return (
    <section
      id="mission-vision"
      className="bg-white border-b border-[#D8E2EC] py-16 lg:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#0A66C2] mb-2">
                Institutional Mandate
              </p>
              <h2 className="font-serif font-bold text-[#072A54] text-2xl sm:text-3xl leading-tight">
                Mission, Vision &amp; Guiding Principles
              </h2>
            </div>
            <p className="text-xs font-mono text-[#475569]">
              COIMBATORE · EST. UNDER ACADEMIC LEADERSHIP
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#D8E2EC] bg-white">
            <article className="p-8 sm:p-9 border-b md:border-b-0 md:border-r border-[#D8E2EC]">
              <p className="text-xs font-mono tracking-wider uppercase text-[#0A66C2] mb-3">
                01 · Our Mission
              </p>
              <h3 className="font-serif font-bold text-xl text-[#072A54] mb-4">
                Rigorous Synthesis &amp; Precision Evaluation
              </h3>
              <p className="text-sm sm:text-base text-[#0F1D2E] leading-relaxed">
                To design, synthesize, and evaluate high-performance functional materials that address global energy sustainability challenges through rigorous academic research and high-precision electrochemical testing.
              </p>
            </article>

            <article className="p-8 sm:p-9 border-b md:border-b-0 md:border-r border-[#D8E2EC] bg-[#EAF6FF]/35">
              <p className="text-xs font-mono tracking-wider uppercase text-[#1E8E43] mb-3">
                02 · Our Vision
              </p>
              <h3 className="font-serif font-bold text-xl text-[#072A54] mb-4">
                Global Excellence in Solid-State Storage
              </h3>
              <p className="text-sm sm:text-base text-[#0F1D2E] leading-relaxed">
                To establish a recognized center of excellence spearheading scientific breakthroughs toward safe, high-energy-density, all-solid-state energy storage and clean hydrogen technologies.
              </p>
            </article>

            <article className="p-8 sm:p-9 bg-[#072A54] text-white">
              <p className="text-xs font-mono tracking-wider uppercase text-[#22D3EE] mb-3">
                03 · Research Philosophy
              </p>
              <h3 className="font-serif font-bold text-xl text-white mb-4">
                Methodological Integrity &amp; Mentorship
              </h3>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Every investigation prioritizes controlled sample preparation, transparent reporting of experimental parameters, and dedicated training of M.Sc., M.Phil., and Ph.D. scholars.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
