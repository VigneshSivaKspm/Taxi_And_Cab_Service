import React from 'react';
import { MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';
import {
  COVERAGE_REGIONS,
  SCHEMATIC_NODES,
  SCHEMATIC_LINKS,
} from '../data/coverage';

export default function ServiceCoverage() {
  const nodeMap = Object.fromEntries(SCHEMATIC_NODES.map((n) => [n.id, n]));

  return (
    <section id="coverage" className="rovanta-section bg-[#EDF4EF] border-b border-[#DDE5DF] overflow-hidden">
      <div className="rovanta-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Static Schematic South India Travel Network SVG */}
          <div className="lg:col-span-6" data-aos="fade-right" data-aos-duration="900">
            <div className="rounded-[18px] bg-[#101917] border border-[#31413A] p-6 sm:p-8 shadow-[0_20px_50px_-16px_rgba(16,25,23,0.28)] text-white">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#31413A]">
                <div>
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFC247]">
                    Schematic Travel Network
                  </span>
                  <p className="mt-0.5 text-xs text-[#B9C8C0]">
                    Stylised South India demonstration corridor diagram
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A9C7B8]">
                  <span className="w-2 h-2 rounded-full bg-[#FFC247]" aria-hidden="true" />
                  <span>Hub Node</span>
                </span>
              </div>

              <div className="mt-4">
                <svg
                  viewBox="0 0 430 480"
                  className="w-full h-auto max-h-[430px]"
                  role="img"
                  aria-label="Schematic Travel Network illustration showing sample South India city connections"
                >
                  {/* Abstract Southern Peninsula Contour */}
                  <path
                    d="M90 36 L372 36 L385 110 L360 190 L330 280 L336 355 L245 415 L205 466 L158 425 L108 360 L64 290 L66 190 L76 110 Z"
                    fill="#172521"
                    stroke="#31413A"
                    strokeWidth="1.5"
                  />

                  {/* Route Connections */}
                  {SCHEMATIC_LINKS.map(([fromId, toId]) => {
                    const from = nodeMap[fromId];
                    const to = nodeMap[toId];
                    if (!from || !to) return null;
                    return (
                      <line
                        key={`${fromId}-${toId}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke="#A9C7B8"
                        strokeOpacity="0.45"
                        strokeWidth="1.6"
                        strokeDasharray="5 5"
                      />
                    );
                  })}

                  {/* City Markers & Labels */}
                  {SCHEMATIC_NODES.map((node) => (
                    <g key={node.id}>
                      {node.primary && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="9"
                          fill="#FFC247"
                          fillOpacity="0.18"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.primary ? 4.5 : 3.2}
                        fill={node.primary ? '#FFC247' : '#A9C7B8'}
                      />
                      <text
                        x={node.x + 8}
                        y={node.y + 3}
                        fill={node.primary ? '#FFFFFF' : '#B9C8C0'}
                        fontSize={node.primary ? '11' : '9.5'}
                        fontWeight={node.primary ? '700' : '500'}
                        fontFamily="Manrope, sans-serif"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>

          {/* Right: State-wise City Groups */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left" data-aos-duration="900">
            <SectionHeading
              eyebrow="Going Where Life Takes You"
              title="From Familiar Streets to New Destinations."
              description="Our fictional intercity showcase centres on Tamil Nadu and extends across neighbouring South Indian business, heritage and leisure destinations."
            />

            <div className="space-y-4">
              {COVERAGE_REGIONS.map((region) => (
                <div
                  key={region.state}
                  className="rounded-[14px] bg-white border border-[#DDE5DF] p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#21443A]" aria-hidden="true" />
                      <h3 className="font-display text-base font-bold text-[#14211F]">
                        {region.state}
                      </h3>
                    </div>
                    <span
                      className={`rounded px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider ${
                        region.isPrimary
                          ? 'bg-[#FFF3D5] text-[#14211F]'
                          : 'bg-[#EDF4EF] text-[#21443A]'
                      }`}
                    >
                      {region.isPrimary ? 'Primary Demo Region' : 'Intercity Example'}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {region.cities.map((city) => (
                      <span
                        key={city}
                        className="inline-flex items-center rounded-[7px] bg-[#F8F7F2] border border-[#DDE5DF] px-3 py-1 text-[13px] font-medium text-[#52615B]"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <DemoNotice text="Schematic Travel Network — illustrative demonstration coverage only. Geographical layout is stylised and actual city coverage is not verified." />

            <div>
              <PrimaryButton href="#routes">Explore Travel Coverage</PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
