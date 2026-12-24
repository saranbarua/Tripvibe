import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../data/tripvibeData';
import { Reveal } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const prefersReduced = useReducedMotion();

  const whatsappHelp = buildWhatsAppUrl(
    'Hello TripVibe! I have a question that is not listed in the FAQ.'
  );

  return (
    <section
      id="faq"
      className="relative bg-[#FFF8F0] py-24 lg:py-28 border-t border-[#101D46]/6"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#F04E37]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[#101D46]">
              Clear Answers Before You Travel.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#667085]">
              Honest information about our tourist visa assistance, flight and hotel booking, and
              overseas work permit guidance.
            </p>
            <div className="pt-2">
              <a
                href={whatsappHelp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#183B78] hover:text-[#F04E37] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF8A24]" aria-hidden="true" />
                <span>Still have a question? Chat on WhatsApp</span>
              </a>
            </div>
          </Reveal>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <div
                    className={`rounded-[22px] border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'bg-white border-[#FF8A24]/40 shadow-[0_12px_32px_rgba(16,29,70,0.08)]'
                        : 'bg-white/85 border-[#101D46]/8 hover:border-[#101D46]/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF8A24]"
                    >
                      <span className="font-display font-bold text-[16.5px] sm:text-[17.5px] leading-snug text-[#101D46]">
                        {item.question}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'bg-[#FFF3E6] text-[#F04E37] rotate-180'
                            : 'bg-[#EAF4FF] text-[#183B78]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          initial={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={prefersReduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                          exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{
                            duration: prefersReduced ? 0.1 : 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 pt-0 text-[15px] leading-[1.7] text-[#475467]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
