import { BatteryCharging, Leaf, Sun, Wind } from 'lucide-react';
import { MRC_ASSETS } from '../lib/constants';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';

const SUSTAINABILITY_PILLARS = [
  {
    icon: Sun,
    title: 'Solar Energy',
    description:
      'High-stability energy storage architectures supporting solar photovoltaic power integration.',
  },
  {
    icon: Wind,
    title: 'Wind Energy',
    description:
      'Electrochemical buffering technologies designed for intermittent renewable generation.',
  },
  {
    icon: BatteryCharging,
    title: 'Battery Research',
    description:
      'Safer all-solid-state lithium, sodium, and proton batteries prioritizing cycle endurance.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Materials',
    description:
      'Biopolymer solid electrolytes and environmentally responsible synthesis pathways.',
  },
] as const;

export function Sustainability() {
  return (
    <section
      id="sustainability"
      className="bg-[#061D35] text-white border-b border-[#092D50] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-3">
                Clean Energy &amp; Sustainability
              </p>
              <h2 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12] tracking-tight">
                Materials Innovation for a Sustainable Tomorrow.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Transitioning toward renewable energy systems requires functional materials with superior ionic transport, thermal safety, and ecological responsibility.
            </p>
          </div>

          <ImageReveal>
            <div className="border border-white/15 bg-[#092D50] overflow-hidden">
              <div className="relative aspect-[16/7] w-full overflow-hidden">
                <ScientificImage
                  src={MRC_ASSETS.sustainabilityEnergy}
                  alt="Solar photovoltaic panel arrays and wind turbines generating clean renewable energy"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D35]/70 via-transparent to-transparent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#061D35]">
                {SUSTAINABILITY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="p-6 sm:p-7">
                      <Icon
                        className="w-5 h-5 text-[#00A6C7] stroke-[1.6] mb-3"
                        aria-hidden="true"
                      />
                      <h3 className="font-serif font-bold text-base text-white mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </ImageReveal>
        </Reveal>
      </div>
    </section>
  );
}
