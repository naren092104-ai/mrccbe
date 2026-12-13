import { Sun, Wind, Leaf, BatteryCharging, FlaskConical } from 'lucide-react';
import { MRC_ASSETS } from '../lib/constants';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';

const SUSTAINABILITY_PILLARS = [
  {
    icon: Sun,
    title: 'Solar Energy Integration',
    description:
      'High-stability energy storage architectures designed to pair reliably with renewable solar generation.',
  },
  {
    icon: Wind,
    title: 'Wind Energy Buffering',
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
      className="bg-[#041326] text-white py-16 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#22D3EE] mb-3">
                Clean Energy &amp; Sustainability
              </p>
              <h2 className="font-serif font-bold text-white text-2xl sm:text-3xl lg:text-[2.25rem] leading-tight">
                Better Materials. Clean Energy. A Sustainable Future.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Advancing the global clean energy transition requires materials that deliver higher ionic conductivity, safer solid-state storage, and lower environmental impact.
              </p>
            </div>
          </div>

          <div className="border border-white/15 bg-[#072A54] overflow-hidden">
            <div className="aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden">
              <ScientificImage
                src={MRC_ASSETS.sustainabilityEnergy}
                alt="Solar photovoltaic panel arrays and wind turbines generating clean renewable energy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#061C38]">
              {SUSTAINABILITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="p-6">
                    <Icon
                      className="w-5 h-5 text-[#22D3EE] stroke-[1.6] mb-3"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif font-bold text-sm text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
