import { Award, BookOpen, Clock, GraduationCap, Users } from 'lucide-react';
import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';

interface VerifiedStat {
  value: number;
  label: string;
  sublabel: string;
  icon: typeof BookOpen;
  accent?: boolean;
}

const VERIFIED_INSTITUTIONAL_STATS: VerifiedStat[] = [
  {
    value: 409,
    label: 'Research Publications',
    sublabel: 'Peer-reviewed scientific articles',
    icon: BookOpen,
    accent: true,
  },
  {
    value: 34,
    label: 'Ph.D. Candidates Guided',
    sublabel: 'Doctoral research supervision',
    icon: GraduationCap,
  },
  {
    value: 36,
    label: 'M.Phil. Candidates Guided',
    sublabel: 'Postgraduate research theses',
    icon: Users,
  },
  {
    value: 36,
    label: 'Years of Research Experience',
    sublabel: 'Solid-state ionics & physics',
    icon: Award,
  },
  {
    value: 37,
    label: 'Years of Teaching Experience',
    sublabel: 'University academic leadership',
    icon: Clock,
  },
];

export function InstitutionalStats() {
  return (
    <section
      id="institutional-metrics"
      aria-label="Institutional Research Metrics"
      className="bg-[#031024] border-b border-white/10 py-14 lg:py-18 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(10,102,194,0.18),transparent_65%)] pointer-events-none"
      />
      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#38BDF8] mb-1.5">
                Verified Institutional Record
              </p>
              <h2 className="font-serif font-bold text-white text-xl sm:text-2xl">
                Decades of Academic &amp; Scientific Leadership
              </h2>
            </div>
            <p className="text-xs font-mono text-[#94A3B8] tracking-wider">
              COIMBATORE · TAMIL NADU · INDIA
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VERIFIED_INSTITUTIONAL_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`p-6 mrc-glass-card mrc-glass-card-hover flex flex-col justify-between ${
                    stat.accent ? 'ring-1 ring-[#38BDF8]/40' : ''
                  }`}
                >
                  <div>
                    <Icon
                      className={`w-5 h-5 mb-4 stroke-[1.6] ${
                        stat.accent ? 'text-[#22D3EE]' : 'text-[#38BDF8]'
                      }`}
                      aria-hidden="true"
                    />
                    <p
                      className={`font-mono text-4xl sm:text-[2.65rem] font-bold tracking-tight leading-none ${
                        stat.accent ? 'text-[#22D3EE]' : 'text-white'
                      }`}
                    >
                      <AnimatedCounter target={stat.value} />
                    </p>
                    <p className="mt-3 font-serif font-bold text-base leading-snug text-white">
                      {stat.label}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                    {stat.sublabel}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
