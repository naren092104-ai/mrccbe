import { motion, useReducedMotion } from 'motion/react';

interface ResearchIllustrationProps {
  variant: 'electrolyte' | 'battery' | 'supercapacitor' | 'polymer' | 'fuelcell';
}

/**
 * Precision editorial scientific illustrations for MRC's five core research areas.
 * Built in Deep Navy, Electric Blue, Silver, and minimal Cyan highlights.
 */
export function ResearchIllustration({ variant }: ResearchIllustrationProps) {
  const prefersReduced = useReducedMotion();

  if (variant === 'electrolyte') {
    return (
      <div className="w-full h-full bg-[#041326] text-white flex flex-col justify-between p-6 select-none relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#93C5FD]/80">
          <span>FIG. SSE-01 · ILLUSTRATIVE MODEL</span>
          <span>SOLID-STATE ION HOPPING</span>
        </div>

        <svg
          viewBox="0 0 380 200"
          className="w-full h-auto my-2"
          role="img"
          aria-label="Scientific illustration of a solid-state crystal lattice with mobile ion conduction pathways"
        >
          {/* Crystal lattice grid */}
          {[45, 100, 155].map((y) => (
            <line
              key={`row-${y}`}
              x1="44"
              y1={y}
              x2="336"
              y2={y}
              stroke="#1E3A5F"
              strokeWidth="1.2"
            />
          ))}
          {[60, 128, 196, 264, 332].map((x) => (
            <line
              key={`col-${x}`}
              x1={x}
              y1="32"
              x2={x}
              y2="168"
              stroke="#1E3A5F"
              strokeWidth="1.2"
            />
          ))}

          {/* Framework host polyhedra nodes */}
          {[45, 100, 155].map((y, ri) =>
            [60, 128, 196, 264, 332].map((x, ci) => (
              <g key={`node-${ri}-${ci}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={(ri + ci) % 2 === 0 ? 7 : 4.5}
                  fill={(ri + ci) % 2 === 0 ? '#0A66C2' : '#072A54'}
                  stroke="#93C5FD"
                  strokeWidth="1.2"
                />
              </g>
            ))
          )}

          {/* Hopping pathway curve */}
          <path
            d="M 88 72 Q 162 48 196 72 T 300 72"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />
          <path
            d="M 88 128 Q 162 152 196 128 T 300 128"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            opacity="0.7"
          />

          {/* Mobile Li+ / Na+ cations */}
          <motion.g
            animate={prefersReduced ? undefined : { x: [0, 110, 212, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="88" cy="72" r="9" fill="#22D3EE" fillOpacity="0.22" />
            <circle cx="88" cy="72" r="5.5" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="1.2" />
            <text
              x="88"
              y="75"
              textAnchor="middle"
              fontSize="7"
              fontWeight="700"
              fill="#041326"
              fontFamily="IBM Plex Mono, monospace"
            >
              +
            </text>
          </motion.g>

          <motion.g
            animate={prefersReduced ? undefined : { x: [212, 100, 0, 212] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="88" cy="128" r="8" fill="#22D3EE" fillOpacity="0.18" />
            <circle cx="88" cy="128" r="5" fill="#FFFFFF" stroke="#22D3EE" strokeWidth="1.4" />
          </motion.g>

          <text
            x="190"
            y="188"
            textAnchor="middle"
            fontSize="9"
            fill="#94A3B8"
            fontFamily="IBM Plex Mono, monospace"
          >
            BULK &amp; INTERFACIAL ION TRANSPORT CHANNELS
          </text>
        </svg>

        <div className="text-xs text-[#CBD5E1] border-t border-white/12 pt-2.5 flex items-center justify-between">
          <span>Ceramic, polymer &amp; composite electrolytes</span>
          <span className="font-mono text-[#22D3EE] text-[11px]">σ(T)</span>
        </div>
      </div>
    );
  }

  if (variant === 'battery') {
    return (
      <div className="w-full h-full bg-[#061C38] text-white flex flex-col justify-between p-6 select-none relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#93C5FD]/80">
          <span>FIG. BAT-02 · ILLUSTRATIVE MODEL</span>
          <span>INTERCALATION ARCHITECTURE</span>
        </div>

        <svg
          viewBox="0 0 380 200"
          className="w-full h-auto my-2"
          role="img"
          aria-label="Scientific illustration of a solid-state battery cell showing anode, solid electrolyte, and layered cathode"
        >
          {/* External load circuit */}
          <path d="M 70 36 L 70 16 L 310 16 L 310 36" fill="none" stroke="#93C5FD" strokeWidth="1.4" />
          <rect x="155" y="7" width="70" height="18" fill="#041326" stroke="#22D3EE" strokeWidth="1" />
          <text
            x="190"
            y="19"
            textAnchor="middle"
            fontSize="8.5"
            fill="#22D3EE"
            fontFamily="IBM Plex Mono, monospace"
          >
            e⁻ CIRCUIT
          </text>

          {/* Anode */}
          <rect x="40" y="36" width="60" height="128" fill="#0A66C2" stroke="#93C5FD" strokeWidth="1" />
          {/* Solid Electrolyte */}
          <rect x="100" y="36" width="180" height="128" fill="#041326" stroke="#22D3EE" strokeOpacity="0.55" strokeWidth="1" />
          {/* Layered Cathode */}
          <rect x="280" y="36" width="60" height="128" fill="#073B70" stroke="#93C5FD" strokeWidth="1" />

          {/* Cathode intercalation planes */}
          {[56, 80, 104, 128, 152].map((y) => (
            <line key={y} x1="286" y1={y} x2="334" y2={y} stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
          ))}

          {/* Ion transport lines */}
          {[68, 100, 132].map((y, idx) => (
            <g key={y}>
              <line
                x1="114"
                y1={y}
                x2="266"
                y2={y}
                stroke="#38BDF8"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <motion.circle
                cx="126"
                cy={y}
                r="5.5"
                fill="#22D3EE"
                stroke="#FFFFFF"
                strokeWidth="1"
                animate={prefersReduced ? undefined : { cx: [126, 254, 126] }}
                transition={{
                  duration: 4.4,
                  delay: idx * 0.65,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </g>
          ))}

          <text
            x="70"
            y="104"
            textAnchor="middle"
            fontSize="9"
            fill="#FFFFFF"
            fontFamily="IBM Plex Mono, monospace"
            transform="rotate(-90 70 104)"
          >
            ANODE
          </text>
          <text
            x="310"
            y="104"
            textAnchor="middle"
            fontSize="9"
            fill="#FFFFFF"
            fontFamily="IBM Plex Mono, monospace"
            transform="rotate(90 310 104)"
          >
            CATHODE
          </text>
          <text
            x="190"
            y="186"
            textAnchor="middle"
            fontSize="9"
            fill="#94A3B8"
            fontFamily="IBM Plex Mono, monospace"
          >
            LI⁺ / NA⁺ SOLID-STATE CELL CONFIGURATION
          </text>
        </svg>

        <div className="text-xs text-[#CBD5E1] border-t border-white/12 pt-2.5 flex items-center justify-between">
          <span>Coin cells &amp; prototype cycle evaluation</span>
          <span className="font-mono text-[#22D3EE] text-[11px]">OCV / Ah</span>
        </div>
      </div>
    );
  }

  if (variant === 'supercapacitor') {
    return (
      <div className="w-full h-full bg-[#F8FAFC] text-[#072A54] flex flex-col justify-between p-6 select-none border-b lg:border-b-0">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#0A66C2]">
          <span>FIG. SC-03 · ILLUSTRATIVE MODEL</span>
          <span>EDLC &amp; PSEUDOCAPACITIVE INTERFACE</span>
        </div>

        <svg
          viewBox="0 0 380 200"
          className="w-full h-auto my-2"
          role="img"
          aria-label="Scientific illustration of supercapacitor double-layer charge separation and pseudocapacitive kinetics"
        >
          <rect x="26" y="28" width="48" height="140" fill="#072A54" />
          <rect x="306" y="28" width="48" height="140" fill="#0A66C2" />
          <rect x="74" y="28" width="232" height="140" fill="#EAF6FF" stroke="#0878C9" strokeWidth="1.2" />
          <line x1="190" y1="28" x2="190" y2="168" stroke="#072A54" strokeWidth="1.5" strokeDasharray="5 4" />

          {[48, 74, 100, 126, 152].map((y) => (
            <g key={y}>
              <circle cx="94" cy={y} r="7.5" fill="#FFFFFF" stroke="#072A54" strokeWidth="1.3" />
              <text x="94" y={y + 3.5} textAnchor="middle" fontSize="9.5" fill="#072A54" fontFamily="IBM Plex Mono, monospace">
                +
              </text>
              <circle cx="286" cy={y} r="7.5" fill="#FFFFFF" stroke="#1E8E43" strokeWidth="1.3" />
              <text x="286" y={y + 3.5} textAnchor="middle" fontSize="10" fill="#1E8E43" fontFamily="IBM Plex Mono, monospace">
                −
              </text>
            </g>
          ))}

          {[61, 100, 139].map((y, idx) => (
            <g key={`flow-${y}`}>
              <line x1="124" y1={y} x2="256" y2={y} stroke="#0A66C2" strokeWidth="1.3" />
              <polygon points={`258,${y} 250,${y - 4} 250,${y + 4}`} fill="#0A66C2" />
              <motion.circle
                cx="132"
                cy={y}
                r="3.5"
                fill="#22D3EE"
                stroke="#072A54"
                strokeWidth="0.9"
                animate={prefersReduced ? undefined : { cx: [132, 246, 132] }}
                transition={{ duration: 3.4, delay: idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </g>
          ))}

          <text x="50" y="98" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 50 98)">
            ELECTRODE (−)
          </text>
          <text x="330" y="98" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" transform="rotate(90 330 98)">
            ELECTRODE (+)
          </text>
          <text x="190" y="188" textAnchor="middle" fontSize="9" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            HELMHOLTZ DOUBLE LAYER · FAST FARADAIC REDOX
          </text>
        </svg>

        <div className="text-xs text-[#475569] border-t border-[#D8E2EC] pt-2.5 flex items-center justify-between">
          <span>High-rate pulsed charge transport</span>
          <span className="font-mono text-[#0A66C2] text-[11px]">F / g</span>
        </div>
      </div>
    );
  }

  if (variant === 'polymer') {
    return (
      <div className="w-full h-full bg-[#041326] text-white flex flex-col justify-between p-6 select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#93C5FD]/80">
          <span>FIG. POL-04 · ILLUSTRATIVE MODEL</span>
          <span>POLYMER NANOCOMPOSITE MATRIX</span>
        </div>

        <svg
          viewBox="0 0 380 200"
          className="w-full h-auto my-2"
          role="img"
          aria-label="Scientific illustration of polymer chains coordinated with dispersed ceramic nanoparticles"
        >
          {/* Intertwined polymer chains */}
          <path
            d="M 30 58 Q 85 26 140 58 T 250 58 T 350 58"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="2.2"
          />
          <path
            d="M 30 104 Q 90 138 150 104 T 270 104 T 350 104"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
          />
          <path
            d="M 30 148 Q 85 120 140 148 T 250 148 T 350 148"
            fill="none"
            stroke="#64748B"
            strokeWidth="1.8"
          />

          {/* Cross-link bridges */}
          {[95, 190, 285].map((x) => (
            <line
              key={x}
              x1={x}
              y1="52"
              x2={x}
              y2="146"
              stroke="#22D3EE"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          ))}

          {/* Dispersed ceramic nanofillers */}
          {[
            [115, 82, 13],
            [215, 78, 15],
            [165, 130, 12],
            [292, 124, 14],
          ].map(([cx, cy, r], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={r} fill="#0A66C2" stroke="#22D3EE" strokeWidth="1.3" />
              <text
                x={cx}
                y={cy + 3}
                textAnchor="middle"
                fontSize="7.5"
                fill="#FFFFFF"
                fontFamily="IBM Plex Mono, monospace"
              >
                NP
              </text>
            </g>
          ))}

          {/* Coordinated mobile cations */}
          {[68, 148, 245, 326].map((cx, idx) => (
            <motion.circle
              key={cx}
              cx={cx}
              cy={idx % 2 === 0 ? 72 : 122}
              r="4.2"
              fill="#22D3EE"
              animate={prefersReduced ? undefined : { y: [-4, 4, -4] }}
              transition={{ duration: 2.8, delay: idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          <text
            x="190"
            y="188"
            textAnchor="middle"
            fontSize="9"
            fill="#94A3B8"
            fontFamily="IBM Plex Mono, monospace"
          >
            SEGMENTAL POLYMER MOTION · NANOFILLER INTERFACES
          </text>
        </svg>

        <div className="text-xs text-[#CBD5E1] border-t border-white/12 pt-2.5 flex items-center justify-between">
          <span>Biopolymer blends &amp; thin-film matrices</span>
          <span className="font-mono text-[#22D3EE] text-[11px]">XRD / FTIR</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-[#072A54] flex flex-col justify-between p-6 select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#0A66C2]">
        <span>FIG. FC-05 · ILLUSTRATIVE MODEL</span>
        <span>PROTON / ANION EXCHANGE MEMBRANE</span>
      </div>

      <svg
        viewBox="0 0 380 200"
        className="w-full h-auto my-2"
        role="img"
        aria-label="Scientific illustration of a proton-exchange membrane hydrogen fuel cell"
      >
        <rect x="28" y="38" width="88" height="120" fill="#EAF6FF" stroke="#0A66C2" strokeWidth="1.2" />
        <rect x="116" y="38" width="148" height="120" fill="#072A54" fillOpacity="0.08" stroke="#072A54" strokeWidth="1.3" />
        <rect x="264" y="38" width="88" height="120" fill="#ECFDF3" stroke="#1E8E43" strokeWidth="1.2" />

        <path d="M 72 38 L 72 16 L 308 16 L 308 38" fill="none" stroke="#072A54" strokeWidth="1.5" />
        <rect x="156" y="7" width="68" height="18" fill="#FFFFFF" stroke="#072A54" strokeWidth="1.1" />
        <text x="190" y="19" textAnchor="middle" fontSize="8.5" fill="#072A54" fontFamily="IBM Plex Mono, monospace">
          e⁻ LOAD
        </text>

        {[66, 98, 130].map((y, idx) => (
          <g key={y}>
            <line x1="126" y1={y} x2="252" y2={y} stroke="#1E8E43" strokeWidth="1.4" strokeDasharray="4 3" />
            <polygon points={`254,${y} 247,${y - 3.5} 247,${y + 3.5}`} fill="#1E8E43" />
            <motion.g
              animate={prefersReduced ? undefined : { x: [-40, 42, -40] }}
              transition={{ duration: 4.2, delay: idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="190" cy={y} r="9" fill="#FFFFFF" stroke="#1E8E43" strokeWidth="1.3" />
              <text x="190" y={y + 3} textAnchor="middle" fontSize="8" fill="#072A54" fontFamily="IBM Plex Mono, monospace">
                H⁺
              </text>
            </motion.g>
          </g>
        ))}

        <text x="72" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#072A54" fontFamily="IBM Plex Mono, monospace">
          H₂
        </text>
        <text x="72" y="109" textAnchor="middle" fontSize="8.5" fill="#475569" fontFamily="IBM Plex Sans, sans-serif">
          Anode Catalyst
        </text>
        <text x="308" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E8E43" fontFamily="IBM Plex Mono, monospace">
          O₂ → H₂O
        </text>
        <text x="308" y="109" textAnchor="middle" fontSize="8.5" fill="#475569" fontFamily="IBM Plex Sans, sans-serif">
          Cathode Catalyst
        </text>
        <text x="190" y="184" textAnchor="middle" fontSize="9" fill="#475569" fontFamily="IBM Plex Mono, monospace">
          MEMBRANE ELECTRODE ASSEMBLY · CLEAN HYDROGEN
        </text>
      </svg>

      <div className="text-xs text-[#475569] border-t border-[#D8E2EC] pt-2.5 flex items-center justify-between">
        <span>PEM / AEM conductivity &amp; catalyst testing</span>
        <span className="font-mono text-[#1E8E43] text-[11px]">H₂ / O₂</span>
      </div>
    </div>
  );
}
