import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';

const VERIFIED_STATS = [
  { value: 409, label: 'Research Publications' },
  { value: 34, label: 'Ph.D. Candidates Guided' },
  { value: 36, label: 'M.Phil. Candidates Guided' },
  { value: 36, label: 'Years of Research Experience' },
  { value: 37, label: 'Years of Teaching Experience' },
] as const;

export function InstitutionalStats() {
  return (
    <section
      id="institutional-metrics"
      aria-label="Verified Institutional Statistics"
      className="bg-[#061D35] text-white border-b border-[#092D50] py-16 lg:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-white/15">
            <div>
              <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00A6C7] mb-1.5">
                Institutional Record
              </p>
              <h2 className="font-serif font-bold text-white text-2xl sm:text-3xl">
                Scholarly Impact &amp; Academic Leadership
              </h2>
            </div>
            <p className="text-xs font-mono tracking-wider uppercase text-white/65">
              Verified Institutional Metrics
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {VERIFIED_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-6 lg:py-2 ${
                  idx === 0 ? 'col-span-2 sm:col-span-1 lg:pr-8' : 'lg:px-8'
                } ${idx === VERIFIED_STATS.length - 1 ? 'lg:pr-0' : ''}`}
              >
                <p className="font-serif font-bold text-5xl sm:text-6xl tracking-tight text-white leading-none">
                  <AnimatedCounter target={stat.value} />
                </p>
                <p className="mt-4 text-sm font-medium text-[#CBD5E1] leading-snug max-w-[18ch]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
