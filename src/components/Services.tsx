import { ArrowRight } from 'lucide-react';
import { COLLABORATION_SERVICES } from '../data/researchAreas';
import { Reveal } from './Reveal';
import type { RoutePath } from '../hooks/useRouter';

interface ServicesProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

export function Services({ onNavigate }: ServicesProps) {
  return (
    <section
      id="services"
      className="bg-white border-b border-[#D8E2EC] py-16 lg:py-24"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0878C9] mb-2">
                Research &amp; Collaboration Services
              </p>
              <h2 className="font-serif font-bold text-[#073B70] text-2xl sm:text-3xl lg:text-[2.15rem] leading-tight">
                Collaborate. Research. Innovate.
              </h2>
            </div>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#073B70] hover:bg-[#064A89] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
              >
                <span>Contact for Research Collaboration</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D8E2EC]">
            {COLLABORATION_SERVICES.map((service) => (
              <article
                key={service.number}
                className="p-7 sm:p-8 border-r border-b border-[#D8E2EC] bg-white hover:bg-[#F7FAFC] transition-colors"
              >
                <p className="font-mono text-xs font-medium text-[#0878C9] tabular-nums mb-3">
                  {service.number}.
                </p>
                <h3 className="font-serif font-bold text-lg text-[#073B70] mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
