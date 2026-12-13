import { Contact } from '../components/Contact';
import { Services } from '../components/Services';
import type { RoutePath } from '../hooks/useRouter';

interface ContactPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <>
      <section className="bg-[#073B70] text-white border-b border-[#064A89] py-12 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8FD0FF] mb-2">
            Coimbatore Laboratory Office
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">
            Contact Material Research Center
          </h1>
          <p className="mt-3 text-base text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Schedule electrochemical characterization slots, discuss joint research ventures or institutional MoUs, or visit our facility in Ramanathapuram, Coimbatore.
          </p>
        </div>
      </section>

      <Contact />
      <Services onNavigate={onNavigate} />
    </>
  );
}
