interface ScientificSchematicProps {
  variant: 'supercapacitor' | 'fuelcell' | 'workstation' | 'stirrer';
}

export function ScientificSchematic({ variant }: ScientificSchematicProps) {
  if (variant === 'supercapacitor') {
    return (
      <div className="w-full h-full bg-[#F7FAFC] flex flex-col justify-between p-6 select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#073B70]/70">
          <span>FIG. SC-03</span>
          <span>EDLC &amp; PSEUDOCAPACITIVE INTERFACE</span>
        </div>
        <svg
          viewBox="0 0 360 180"
          className="w-full h-auto my-2"
          role="img"
          aria-label="Schematic of high-rate charge transport in supercapacitor and pseudocapacitor electrodes"
        >
          <rect x="20" y="24" width="46" height="132" fill="#073B70" />
          <rect x="294" y="24" width="46" height="132" fill="#064A89" />
          <rect x="66" y="24" width="228" height="132" fill="#EAF6FF" stroke="#0878C9" strokeWidth="1" />
          <line x1="180" y1="24" x2="180" y2="156" stroke="#073B70" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Positive & negative charge layers */}
          {[42, 66, 90, 114, 138].map((y) => (
            <g key={y}>
              <circle cx="84" cy={y} r="7" fill="#FFFFFF" stroke="#073B70" strokeWidth="1.2" />
              <text x="84" y={y + 3.5} textAnchor="middle" fontSize="9" fill="#073B70" fontFamily="IBM Plex Mono, monospace">
                +
              </text>
              <circle cx="276" cy={y} r="7" fill="#FFFFFF" stroke="#239447" strokeWidth="1.2" />
              <text x="276" y={y + 3.5} textAnchor="middle" fontSize="10" fill="#239447" fontFamily="IBM Plex Mono, monospace">
                −
              </text>
            </g>
          ))}

          {/* Fast ion transport arrows */}
          {[54, 90, 126].map((y) => (
            <g key={`arrow-${y}`}>
              <line x1="118" y1={y} x2="242" y2={y} stroke="#0878C9" strokeWidth="1.25" />
              <polygon points={`242,${y} 235,${y - 3.5} 235,${y + 3.5}`} fill="#0878C9" />
            </g>
          ))}

          <text x="43" y="94" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 43 94)">
            ANODE
          </text>
          <text x="317" y="94" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" transform="rotate(90 317 94)">
            CATHODE
          </text>
          <text x="180" y="172" textAnchor="middle" fontSize="9" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            ION-PERMEABLE SEPARATOR · PULSED CHARGE TRANSPORT
          </text>
        </svg>
        <div className="text-xs text-[#475569] border-t border-[#D8E2EC] pt-2.5">
          Double-layer charge accumulation and rapid faradaic kinetics
        </div>
      </div>
    );
  }

  if (variant === 'fuelcell') {
    return (
      <div className="w-full h-full bg-[#F7FAFC] flex flex-col justify-between p-6 select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#073B70]/70">
          <span>FIG. FC-05</span>
          <span>PROTON / ANION EXCHANGE MEMBRANE</span>
        </div>
        <svg
          viewBox="0 0 360 180"
          className="w-full h-auto my-2"
          role="img"
          aria-label="Schematic of proton and anion exchange membrane in clean hydrogen fuel cells"
        >
          <rect x="24" y="34" width="84" height="112" fill="#EAF6FF" stroke="#0878C9" strokeWidth="1" />
          <rect x="108" y="34" width="144" height="112" fill="#073B70" fillOpacity="0.08" stroke="#073B70" strokeWidth="1.2" />
          <rect x="252" y="34" width="84" height="112" fill="#ECFDF3" stroke="#239447" strokeWidth="1" />

          {/* External electron circuit */}
          <path d="M 66 34 L 66 14 L 294 14 L 294 34" fill="none" stroke="#073B70" strokeWidth="1.4" />
          <rect x="150" y="5" width="60" height="18" fill="#FFFFFF" stroke="#073B70" strokeWidth="1" />
          <text x="180" y="17" textAnchor="middle" fontSize="9" fill="#073B70" fontFamily="IBM Plex Mono, monospace">
            e⁻ LOAD
          </text>

          {/* Proton channels across membrane */}
          {[62, 90, 118].map((y) => (
            <g key={y}>
              <line x1="120" y1={y} x2="238" y2={y} stroke="#239447" strokeWidth="1.5" strokeDasharray="4 3" />
              <polygon points={`240,${y} 233,${y - 3.5} 233,${y + 3.5}`} fill="#239447" />
              <circle cx="180" cy={y} r="9" fill="#FFFFFF" stroke="#239447" strokeWidth="1.2" />
              <text x="180" y={y + 3} textAnchor="middle" fontSize="8" fill="#073B70" fontFamily="IBM Plex Mono, monospace">
                H⁺
              </text>
            </g>
          ))}

          <text x="66" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#073B70" fontFamily="IBM Plex Mono, monospace">
            H₂
          </text>
          <text x="66" y="102" textAnchor="middle" fontSize="8.5" fill="#475569" fontFamily="IBM Plex Sans, sans-serif">
            Anode Catalyst
          </text>
          <text x="294" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#239447" fontFamily="IBM Plex Mono, monospace">
            O₂ → H₂O
          </text>
          <text x="294" y="102" textAnchor="middle" fontSize="8.5" fill="#475569" fontFamily="IBM Plex Sans, sans-serif">
            Cathode Catalyst
          </text>
          <text x="180" y="166" textAnchor="middle" fontSize="9" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            ELECTROLYTE MEMBRANE · ELECTROCATALYST ANALYSIS
          </text>
        </svg>
        <div className="text-xs text-[#475569] border-t border-[#D8E2EC] pt-2.5">
          Selective ionic exchange pathways and clean hydrogen electrocatalysis
        </div>
      </div>
    );
  }

  if (variant === 'workstation') {
    return (
      <div className="w-full h-full bg-[#073B70] text-white flex flex-col justify-between p-6 select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#EAF6FF]/75">
          <span>NYQUIST IMPEDANCE TRACE</span>
          <span>−Z″ vs. Z′</span>
        </div>
        <svg
          viewBox="0 0 360 170"
          className="w-full h-auto my-2"
          role="img"
          aria-label="Nyquist complex impedance semicircle and Warburg diffusion plot"
        >
          {/* Coordinate grid */}
          {[30, 65, 100, 135].map((y) => (
            <line key={`h-${y}`} x1="42" y1={y} x2="335" y2={y} stroke="#EAF6FF" strokeOpacity="0.14" strokeWidth="1" />
          ))}
          {[42, 115, 188, 261, 335].map((x) => (
            <line key={`v-${x}`} x1={x} y1="20" x2={x} y2="140" stroke="#EAF6FF" strokeOpacity="0.14" strokeWidth="1" />
          ))}
          {/* Axes */}
          <line x1="42" y1="140" x2="340" y2="140" stroke="#EAF6FF" strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="42" y1="18" x2="42" y2="140" stroke="#EAF6FF" strokeOpacity="0.65" strokeWidth="1.2" />

          {/* Nyquist semicircle + inclined low-frequency spike */}
          <path
            d="M 68 140 A 72 72 0 0 1 212 140 L 296 52"
            fill="none"
            stroke="#5BC0FF"
            strokeWidth="2.2"
          />
          {/* Sample data points */}
          {[
            [68, 140],
            [82, 98],
            [112, 74],
            [140, 68],
            [170, 74],
            [196, 98],
            [212, 140],
            [240, 111],
            [268, 81],
            [296, 52],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3" fill="#FFFFFF" stroke="#0878C9" strokeWidth="1.2" />
          ))}

          {/* Bulk resistance annotation */}
          <line x1="212" y1="140" x2="212" y2="152" stroke="#5BC0FF" strokeWidth="1" />
          <text x="212" y="163" textAnchor="middle" fontSize="9" fill="#EAF6FF" fontFamily="IBM Plex Mono, monospace">
            R_b (Bulk Resistance)
          </text>
          <text x="28" y="84" textAnchor="middle" fontSize="9" fill="#EAF6FF" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 28 84)">
            −Z″ (Ω)
          </text>
        </svg>
        <div className="text-xs text-[#EAF6FF]/80 border-t border-white/15 pt-2.5">
          Multi-channel acquisition for ionic conductivity and bulk resistance extraction
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#031024] text-white flex flex-col justify-between p-6 select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#93C5FD]/80">
        <span>SYNTHESIS CONTROL</span>
        <span>HOMOGENEOUS MIXING</span>
      </div>
      <svg
        viewBox="0 0 360 170"
        className="w-full h-auto my-2"
        role="img"
        aria-label="Schematic of temperature-regulated homogeneous polymer synthesis"
      >
        <rect x="115" y="128" width="130" height="24" fill="#072A54" stroke="#38BDF8" strokeOpacity="0.4" />
        <rect x="128" y="118" width="104" height="10" fill="#0A66C2" />
        <path d="M 142 36 L 142 118 L 218 118 L 218 36" fill="#061836" stroke="#93C5FD" strokeWidth="1.6" />
        <path d="M 144 66 Q 162 58 180 66 T 216 66 L 216 116 L 144 116 Z" fill="#0A66C2" fillOpacity="0.45" />
        <rect x="166" y="108" width="28" height="5" rx="2.5" fill="#22D3EE" />
        <path d="M 158 88 A 24 10 0 0 1 202 88" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="180" y="143" textAnchor="middle" fontSize="8.5" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">
          THERMAL + RPM CONTROL
        </text>
      </svg>
      <div className="text-xs text-[#CBD5E1] border-t border-white/12 pt-2.5">
        Controlled thermal and magnetic agitation for uniform electrolyte films
      </div>
    </div>
  );
}
