import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Compass,
  FileText,
  Plane,
  X,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/tripvibeData';
import { Reveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectServiceInquiry: (serviceValue: string) => void;
}

function ServiceIcon({ name, className }: { name: ServiceItem['iconName']; className?: string }) {
  switch (name) {
    case 'file-text':
      return <FileText className={className} aria-hidden="true" />;
    case 'plane':
      return <Plane className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const prefersReduced = useReducedMotion();

  const handleInquire = (service: ServiceItem) => {
    setSelectedService(null);
    onSelectServiceInquiry(service.inquiryValue);
  };

  return (
    <section
      id="services"
      className="relative bg-[#FFF8F0] pt-16 pb-24 lg:pt-24 lg:pb-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#F04E37] mb-3">
              Travel &amp; Consultancy Services
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#101D46]">
              Your Journey, Our Expertise.
            </h2>
            <p className="font-bn text-[17px] sm:text-[18px] text-[#667085] mt-3">
              ভ্রমণের প্রতিটি ধাপে নির্ভরযোগ্য সহযোগিতা।
            </p>
          </div>
          <p className="text-[15px] leading-relaxed text-[#667085] max-w-md">
            From tourist visa preparation and flight options to stays and overseas work permit
            documentation — organized support designed around your schedule.
          </p>
        </Reveal>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SERVICES.map((service, idx) => {
            const isDark = service.id === 'work-permit';
            const spanClass =
              idx === 0 || idx === 3
                ? 'lg:col-span-3'
                : idx === 4
                ? 'md:col-span-2 lg:col-span-6'
                : 'lg:col-span-3';

            if (isDark) {
              return (
                <Reveal key={service.id} delay={0.12} className={spanClass}>
                  <div className="group relative h-full rounded-[26px] overflow-hidden bg-gradient-to-br from-[#101D46] via-[#15295D] to-[#183B78] text-white border border-white/10 shadow-[0_18px_45px_rgba(16,29,70,0.16)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FF8A24]/15 text-[#FF8A24] border border-[#FF8A24]/30">
                            <ServiceIcon name={service.iconName} className="w-6 h-6" />
                          </span>
                          <span className="font-display font-bold text-[15px] tabular-nums text-white/45">
                            {service.index}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-[24px] sm:text-[28px] leading-tight text-white">
                          {service.title}
                        </h3>
                        <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#EAF4FF]/80 mt-3 max-w-xl">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-5 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="group/btn inline-flex items-center gap-2 text-[14px] font-semibold text-[#FF8A24] hover:text-[#FFB36B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24] rounded"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                        <a
                          href="#work-permit"
                          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white/75 hover:text-white transition-colors"
                        >
                          <span>See Poland &amp; Portugal</span>
                        </a>
                      </div>
                    </div>

                    {service.image && (
                      <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full overflow-hidden">
                        <img
                          src={service.image}
                          alt="Warsaw architecture representing European work permit opportunities"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-r from-[#15295D] via-[#15295D]/25 to-transparent hidden lg:block"
                        />
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal key={service.id} delay={idx * 0.06} className={spanClass}>
                <article className="group h-full bg-white rounded-[26px] border border-[#101D46]/8 shadow-[0_8px_30px_rgba(16,29,70,0.05)] hover:shadow-[0_18px_42px_rgba(16,29,70,0.10)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                  {service.image ? (
                    <div className="relative h-48 overflow-hidden bg-[#183B78]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101D46]/55 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-4 left-6 font-display font-bold text-[14px] text-white/90 tabular-nums">
                        {service.index}
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`relative h-36 px-7 pt-6 overflow-hidden ${service.accentBg} border-b ${service.accentBorder}`}
                    >
                      {/* Subtle Architectural Flight Route / Horizon SVG Motif */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 360 120"
                        className="w-full h-full opacity-35"
                        preserveAspectRatio="xMidYMid slice"
                      >
                        {service.id === 'air-ticket' ? (
                          <>
                            <path
                              d="M-20,105 C80,25 220,15 380,82"
                              fill="none"
                              stroke="#183B78"
                              strokeWidth="2"
                              strokeDasharray="6 7"
                            />
                            <circle cx="48" cy="64" r="5" fill="#183B78" />
                            <circle cx="298" cy="56" r="5" fill="#FF8A24" />
                          </>
                        ) : (
                          <>
                            <rect x="30" y="54" width="46" height="70" rx="6" fill="none" stroke="#C23622" strokeWidth="1.75" />
                            <rect x="92" y="34" width="64" height="90" rx="6" fill="none" stroke="#C23622" strokeWidth="1.75" />
                            <rect x="172" y="48" width="52" height="76" rx="6" fill="none" stroke="#C23622" strokeWidth="1.75" />
                            <line x1="110" y1="54" x2="138" y2="54" stroke="#F04E37" strokeWidth="1.75" />
                            <line x1="110" y1="72" x2="138" y2="72" stroke="#F04E37" strokeWidth="1.75" />
                            <line x1="110" y1="90" x2="138" y2="90" stroke="#F04E37" strokeWidth="1.75" />
                          </>
                        )}
                      </svg>
                      <span
                        className={`absolute top-5 right-6 font-display font-bold text-[14px] tabular-nums ${service.accentText} opacity-75`}
                      >
                        {service.index}
                      </span>
                    </div>
                  )}

                  <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <div
                        className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl ${service.accentBg} ${service.accentText} border ${service.accentBorder} mb-5`}
                      >
                        <ServiceIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-[22px] text-[#101D46] leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#667085] mt-2.5">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="group/btn inline-flex items-center gap-2 text-[14px] font-semibold text-[#183B78] hover:text-[#F04E37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24] rounded"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            key="service-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[90] bg-[#101D46]/65 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              key="service-modal-card"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: prefersReduced ? 0.1 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[28px] max-w-lg w-full p-7 sm:p-8 shadow-2xl border border-[#101D46]/10"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedService.accentBg} ${selectedService.accentText} border ${selectedService.accentBorder}`}
                  >
                    <ServiceIcon name={selectedService.iconName} className="w-6 h-6" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-[#667085] tabular-nums">
                      Service {selectedService.index.replace('.', '')}
                    </p>
                    <h3
                      id="service-modal-title"
                      className="font-display font-bold text-[22px] text-[#101D46]"
                    >
                      {selectedService.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-[#667085] hover:bg-[#EAF4FF] hover:text-[#101D46] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-[15px] leading-relaxed text-[#667085] mb-6">
                {selectedService.shortDescription}
              </p>

              <ul className="space-y-3 mb-7">
                {selectedService.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 text-[14.5px] text-[#101D46]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EAF4FF] text-[#183B78] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#101D46]/8">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 rounded-full text-[14px] font-medium text-[#667085] hover:text-[#101D46] transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleInquire(selectedService)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-semibold text-white bg-gradient-to-r from-[#FF8A24] to-[#F04E37] shadow-md hover:shadow-lg transition-all"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
