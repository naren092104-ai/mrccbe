import { Contact } from '../components/Contact';
import { Services } from '../components/Services';
import type { RoutePath } from '../hooks/useRouter';

interface ContactPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <>
      <section className="bg-[#041326] text-white border-b border-white/10 py-14 lg:py-18">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#22D3EE] mb-2">
            Coimbatore Laboratory Office
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">
            Contact Material Research Center
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            Schedule electrochemical characterization slots, discuss joint research ventures or institutional MoUs, or visit our facility in Ramanathapuram, Coimbatore.
          </p>
        </div>
      </section>

      <Contact />
      <Services onNavigate={onNavigate} />
    </>
  );
}
