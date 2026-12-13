import { Contact } from '../components/Contact';
import { Services } from '../components/Services';
import type { RoutePath } from '../hooks/useRouter';

interface ContactPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <>
      <section className="bg-[#061D35] text-white border-b border-[#092D50] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-3">
            Coimbatore Laboratory Office
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Contact Materials Research Center
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Schedule electrochemical characterization slots, discuss joint research ventures or institutional MoUs, or visit our facility in Ramanathapuram, Coimbatore.
          </p>
        </div>
      </section>

      <Contact />
      <Services onNavigate={onNavigate} />
    </>
  );
}
