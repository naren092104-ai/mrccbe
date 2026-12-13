import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';

interface VerifiedStat {
  value: number;
  label: string;
  sublabel: string;
  accent?: boolean;
}

const VERIFIED_INSTITUTIONAL_STATS: VerifiedStat[] = [
  {
    value: 409,
    label: 'Research Publications',
    sublabel: 'Peer-reviewed scientific articles',
    accent: true,
  },
  {
    value: 34,
    label: 'Ph.D. Candidates Guided',
    sublabel: 'Doctoral research supervision',
  },
  {
    value: 36,
    label: 'M.Phil. Candidates Guided',
    sublabel: 'Postgraduate research theses',
  },
  {
    value: 36,
    label: 'Years of Research Experience',
    sublabel: 'Solid-state ionics & physics',
  },
  {
    value: 37,
    label: 'Years of Teaching Experience',
    sublabel: 'University academic leadership',
  },
];

export function InstitutionalStats() {
  return (
    <section
      id="institutional-metrics"
      aria-label="Institutional Research Metrics"
      className="bg-white border-b border-[#D8E2EC] py-12 lg:py-16"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#0A66C2] mb-1.5">
                Verified Institutional Record
              </p>
              <h2 className="font-serif font-bold text-[#072A54] text-xl sm:text-2xl">
                Decades of Academic &amp; Scientific Leadership
              </h2>
            </div>
            <p className="text-xs font-mono text-[#475569]">
              COIMBATORE · TAMIL NADU · INDIA
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#D8E2EC]">
            {VERIFIED_INSTITUTIONAL_STATS.map((stat) => (
              <div
                key={stat.label}
                className={`p-6 sm:p-7 border-r border-b border-[#D8E2EC] flex flex-col justify-between transition-colors ${
                  stat.accent
                    ? 'bg-[#072A54] text-white'
                    : 'bg-white hover:bg-[#F8FAFC]'
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-4xl sm:text-[2.65rem] font-bold tracking-tight leading-none ${
                      stat.accent ? 'text-[#22D3EE]' : 'text-[#072A54]'
                    }`}
                  >
                    <AnimatedCounter target={stat.value} />
                  </p>
                  <p
                    className={`mt-3 font-serif font-bold text-base leading-snug ${
                      stat.accent ? 'text-white' : 'text-[#0F1D2E]'
                    }`}
                  >
                    {stat.label}
                  </p>
                </div>
                <p
                  className={`mt-3 text-xs leading-relaxed ${
                    stat.accent ? 'text-[#CBD5E1]' : 'text-[#475569]'
                  }`}
                >
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
