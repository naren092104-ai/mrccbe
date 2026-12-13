import { BatteryCharging, FlaskConical, Leaf, Sun, Wind } from 'lucide-react';
import { MRC_ASSETS } from '../lib/constants';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';

const SUSTAINABILITY_PILLARS = [
  {
    icon: Sun,
    title: 'Solar Energy',
    description:
      'High-stability energy storage architectures designed to pair reliably with renewable solar generation.',
  },
  {
    icon: Wind,
    title: 'Wind Energy',
    description:
      'Electrochemical systems supporting intermittent grid and decentralized wind power storage.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Materials',
    description:
      'Biodegradable ionic polymer systems and environmentally responsible synthesis pathways.',
  },
  {
    icon: BatteryCharging,
    title: 'Battery Technology',
    description:
      'Next-generation all-solid-state lithium and sodium chemistries prioritizing safety and cycle endurance.',
  },
  {
    icon: FlaskConical,
    title: 'Clean Energy Research',
    description:
      'Fundamental electrochemical investigation bridging laboratory discovery and clean hydrogen conversion.',
  },
] as const;

export function Sustainability() {
  return (
    <section
      id="sustainability"
      className="bg-[#F8F7F2] border-b border-[#E8E5DD] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#84917D] mb-3">
                Clean Energy &amp; Sustainability
              </p>
              <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12]">
                Better Materials. Clean Energy. A Sustainable Future.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#77746D] leading-relaxed">
              Advancing the global clean energy transition requires materials that deliver higher ionic conductivity, safer solid-state storage, and lower environmental impact.
            </p>
          </div>

          <ImageReveal>
            <div className="border border-[#E8E5DD] bg-[#F8F7F2] overflow-hidden">
              <div className="aspect-[16/7] w-full overflow-hidden bg-[#252525]">
                <ScientificImage
                  src={MRC_ASSETS.sustainabilityEnergy}
                  alt="Solar photovoltaic panel arrays and wind turbines generating clean renewable energy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E8E5DD] bg-[#FFFFFF]">
                {SUSTAINABILITY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="p-6">
                      <Icon
                        className="w-5 h-5 text-[#84917D] stroke-[1.6] mb-3"
                        aria-hidden="true"
                      />
                      <h3 className="font-serif font-semibold text-sm text-[#252525] mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#77746D] leading-relaxed">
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
