import { Facilities } from '../components/Facilities';

export function FacilitiesPage() {
  return (
    <>
      <section className="bg-[#073B70] text-white border-b border-[#064A89] py-12 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8FD0FF] mb-2">Materials Research Laboratory · Coimbatore</p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">Advanced Research and Characterization Facilities.</h1>
          <p className="mt-3 text-base text-[#EAF6FF]/85 max-w-2xl leading-relaxed">Learn about MRC laboratory capabilities for electrochemical impedance measurements, controlled thermal preparation and materials research. Contact the center to confirm current facility access and service availability.</p>
        </div>
      </section>
      <Facilities />
    </>
  );
}
