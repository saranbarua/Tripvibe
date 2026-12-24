import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { WORK_PERMIT_COUNTRIES, WORK_PERMIT_STEPS } from '../data/tripvibeData';
import { Reveal } from './MotionPrimitives';

interface WorkPermitSectionProps {
  onExploreCountry: (countryName: 'Poland' | 'Portugal') => void;
}

export function WorkPermitSection({ onExploreCountry }: WorkPermitSectionProps) {
  return (
    <section
      id="work-permit"
      className="relative bg-[#101D46] text-white py-24 lg:py-28 overflow-hidden"
    >
      {/* Subtle Top Curve Transition from Cream */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[1px] left-0 right-0 leading-none overflow-hidden rotate-180"
      >
        <svg
          viewBox="0 0 1440 72"
          className="w-full h-8 sm:h-12 fill-[#FFF8F0]"
          preserveAspectRatio="none"
        >
          <path d="M0,40 C360,84 820,4 1440,36 L1440,72 L0,72 Z" />
        </svg>
      </div>

      {/* Tasteful Ambient Orange Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-40 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,138,36,0.16)_0%,rgba(240,78,55,0.06)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(24,59,120,0.45)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-4">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF8A24] mb-3">
              Overseas Employment Guidance
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-white">
              Your Career Beyond Borders.
            </h2>
            <p className="font-bn text-[17px] sm:text-[18px] leading-relaxed text-[#EAF4FF]/85 mt-3">
              বিদেশে কাজের স্বপ্ন পূরণে সঠিক তথ্য, ডকুমেন্টেশন ও প্রক্রিয়াগত সহযোগিতা।
            </p>
          </div>
          <p className="text-[14.5px] leading-relaxed text-white/70 max-w-md">
            Structured documentation support and clear process information for candidates exploring
            European employment pathways.
          </p>
        </Reveal>

        {/* Two Large Country Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 lg:mb-20">
          {WORK_PERMIT_COUNTRIES.map((country, idx) => (
            <Reveal key={country.id} delay={idx * 0.1}>
              <article className="group h-full bg-[#16275B]/85 rounded-[28px] overflow-hidden border border-white/12 shadow-[0_24px_60px_rgba(4,9,26,0.42)] flex flex-col">
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#183B78]">
                  <img
                    src={country.image}
                    alt={country.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101D46] via-[#101D46]/30 to-transparent"
                  />
                  <div className="absolute bottom-5 left-7 right-7 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[12px] font-medium text-[#EAF4FF]/85 mb-1">
                        {country.regionLabel}
                      </p>
                      <h3 className="font-display font-extrabold text-[30px] sm:text-[34px] leading-none text-white flex items-center gap-3">
                        <span>{country.name}</span>
                        <span className="text-[28px]" aria-hidden="true">
                          {country.flag}
                        </span>
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-7">
                  <div>
                    <ul className="space-y-3.5">
                      {country.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] text-[#EAF4FF]"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-[#FF8A24] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[13px] leading-relaxed text-white/60 mt-6 pt-5 border-t border-white/10">
                      {country.note}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onExploreCountry(country.name as 'Poland' | 'Portugal')}
                      className="group/btn inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[14px] font-semibold text-white bg-gradient-to-r from-[#FF8A24] to-[#F04E37] shadow-[0_10px_24px_rgba(240,78,55,0.3)] hover:shadow-[0_14px_30px_rgba(240,78,55,0.42)] hover:scale-[1.02] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Explore Opportunities</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Horizontal 5-Step Process Timeline */}
        <Reveal className="pt-12 border-t border-white/12">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A24] mb-2">
                Step-by-Step Support
              </p>
              <h3 className="font-display font-bold text-[24px] sm:text-[28px] text-white">
                How the Process Works
              </h3>
            </div>
            <p className="text-[13.5px] text-white/65">
              Clear stages from first conversation to follow-up.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5 relative">
            {WORK_PERMIT_STEPS.map((step, index) => (
              <div key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-[#FF8A24]/15 border border-[#FF8A24]/35 text-[#FF8A24] font-display font-bold text-[14px] flex items-center justify-center shrink-0 tabular-nums">
                    {step.number}
                  </span>
                  {index < WORK_PERMIT_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block flex-1 h-[1px] border-t border-dashed border-white/25"
                    />
                  )}
                </div>
                <h4 className="font-display font-bold text-[16px] text-white leading-snug mb-2">
                  {step.title}
                </h4>
                <p className="text-[13.5px] leading-relaxed text-white/68">{step.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Honest Transparency Disclaimer */}
        <Reveal delay={0.1} className="mt-12">
          <div className="rounded-2xl bg-white/6 border border-white/14 px-5 py-4 flex items-start gap-3.5 max-w-4xl">
            <Info className="w-5 h-5 text-[#FF8A24] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[13.5px] leading-relaxed text-[#EAF4FF]/90">
              <strong className="font-semibold text-white">Important Note:</strong> Employment
              opportunities and work permit approval depend on employer eligibility and the
              relevant immigration authorities. TripVibe does not guarantee employment, work
              permits, or visas.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
