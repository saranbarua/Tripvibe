import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, Plane } from 'lucide-react';
import { MEDIA, buildWhatsAppUrl } from '../data/tripvibeData';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const cardTopY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -26]);
  const cardBottomY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 28]);

  const whatsAppHref = buildWhatsAppUrl(
    'Hello TripVibe! I would like a free travel consultation for my upcoming trip.'
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] lg:min-h-[820px] flex flex-col justify-between overflow-hidden hero-animated-sky text-white pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Subtle Sunset & Royal Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,138,36,0.28)_0%,rgba(240,78,55,0.12)_42%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-32 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.20)_0%,rgba(24,59,120,0.08)_50%,transparent_75%)] blur-2xl"
      />

      {/* Subtle Night-Sky Stars */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 860"
      >
        <g fill="#FFFFFF">
          <circle cx="140" cy="120" r="1.5" opacity="0.7" />
          <circle cx="290" cy="84" r="1.2" opacity="0.5" />
          <circle cx="460" cy="155" r="1.6" opacity="0.6" />
          <circle cx="670" cy="92" r="1.2" opacity="0.45" />
          <circle cx="880" cy="138" r="1.8" opacity="0.65" />
          <circle cx="1090" cy="74" r="1.4" opacity="0.7" />
          <circle cx="1290" cy="160" r="1.2" opacity="0.55" />
          <circle cx="96" cy="340" r="1.2" opacity="0.4" />
          <circle cx="600" cy="240" r="1.1" opacity="0.35" />
        </g>

        {/* Flight Route Arc */}
        <path
          id="heroFlightPath"
          d="M -60 280 C 260 110, 620 75, 960 190 C 1180 264, 1340 165, 1510 105"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Smoothly Moving Airplane Along the Upper Horizon */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute top-[12%] left-0 z-10 text-[#FF8A24]"
          initial={{ x: '-6vw', y: 42, rotate: -10, opacity: 0 }}
          animate={{
            x: ['-6vw', '32vw', '68vw', '106vw'],
            y: [46, -18, 22, -26],
            rotate: [-12, -3, 7, -8],
            opacity: [0, 0.9, 0.85, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div className="relative flex items-center">
            <span className="w-16 h-[1.5px] mr-1 bg-gradient-to-r from-transparent via-white/40 to-[#FF8A24]/80 rounded-full" />
            <Plane className="w-5 h-5 rotate-45 drop-shadow-[0_0_12px_rgba(255,138,36,0.55)]" />
          </div>
        </motion.div>
      )}

      {/* Drifting Translucent Cloud Silhouettes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 180"
        className="pointer-events-none absolute bottom-16 left-0 w-[125%] max-w-none opacity-[0.07] cloud-drift-1"
      >
        <path
          fill="#EAF4FF"
          d="M0 160 C110 100, 190 120, 290 130 C390 60, 520 75, 620 125 C730 85, 860 95, 970 135 C1060 90, 1140 100, 1200 140 L1200 180 L0 180 Z"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 160"
        className="pointer-events-none absolute bottom-20 -right-16 w-[115%] max-w-none opacity-[0.06] cloud-drift-2"
      >
        <path
          fill="#FFF8F0"
          d="M0 140 C150 90, 280 110, 410 95 C520 45, 690 70, 810 115 C930 70, 1080 90, 1200 120 L1200 160 L0 160 Z"
        />
      </svg>

      {/* Main Two-Column Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto pt-4 lg:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FFB066]"
            >
              <Plane className="w-4 h-4 -rotate-45 text-[#FF8A24]" aria-hidden="true" />
              <span>Your Journey Starts Here</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold text-[clamp(2.5rem,4.7vw,4.1rem)] leading-[1.06] tracking-[-0.025em] text-white"
            >
              Your Next Journey,
              <br />
              <span className="bg-gradient-to-r from-[#FF8A24] via-[#FFB36B] to-[#F04E37] bg-clip-text text-transparent">
                Your Kind of Vibe.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-bn text-[17px] sm:text-[19px] leading-[1.65] text-[#EAF4FF] max-w-[54ch]"
            >
              দেশ হোক কিংবা বিদেশ, আপনার স্বপ্নের ভ্রমণকে সহজ করতে TripVibe আছে আপনার পাশে।
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="text-[15px] sm:text-[16px] leading-[1.65] text-white/75 max-w-[52ch]"
            >
              Visa assistance, flight booking, hotel reservations and international travel solutions
              — all in one place.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[15px] font-semibold text-white bg-gradient-to-r from-[#FF8A24] to-[#F04E37] shadow-[0_12px_28px_rgba(240,78,55,0.34)] hover:shadow-[0_16px_34px_rgba(240,78,55,0.44)] hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Free Consultation</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[15px] font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/25 backdrop-blur-sm transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24]"
              >
                <MessageCircle className="w-4 h-4 text-[#FF8A24]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="pt-2 flex items-center gap-2 text-[13px] text-white/65"
            >
              <span>Travel Planning Made Simple.</span>
              <span aria-hidden="true">·</span>
              <span>Visa, Flights &amp; Overseas Guidance</span>
            </motion.div>
          </div>

          {/* Right Column: Overlapping Editorial Photo Composition */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px]">
              {/* Decorative Soft Gradient Ring Behind Photo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[38px] bg-gradient-to-tr from-[#FF8A24]/30 via-transparent to-[#60A5FA]/25 blur-xl opacity-80"
              />

              {/* Main Organic Rounded Destination Frame */}
              <motion.div
                style={{ y: photoY }}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-[30px] overflow-hidden shadow-[0_28px_70px_rgba(6,12,32,0.5)] border border-white/15 bg-[#183B78] aspect-[4/5]"
              >
                <img
                  src={MEDIA.amalfiSunset}
                  alt="Sunset view over Positano on the Amalfi Coast, Italy"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101D46]/70 via-transparent to-transparent"
                />
              </motion.div>

              {/* Floating Flight Ticket Inspiration Card */}
              <motion.div
                style={{ y: cardTopY }}
                initial={prefersReduced ? false : { opacity: 0, x: -20, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block absolute -left-8 lg:-left-12 top-10 bg-white text-[#101D46] rounded-2xl p-4 shadow-[0_18px_40px_rgba(16,29,70,0.28)] border border-[#101D46]/6 w-[216px]"
              >
                <div className="flex items-center justify-between text-[11px] font-medium text-[#667085] mb-2">
                  <span>Sample Itinerary</span>
                  <Plane className="w-3.5 h-3.5 text-[#FF8A24]" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between font-display font-bold text-[18px] tracking-tight tabular-nums">
                  <span>DAC</span>
                  <span className="flex-1 mx-2 border-t border-dashed border-[#101D46]/25" />
                  <span className="text-[#183B78]">FCO</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#667085] mt-1">
                  <span>Dhaka</span>
                  <span>Rome</span>
                </div>
              </motion.div>

              {/* Floating Destination Card */}
              <motion.div
                style={{ y: cardBottomY }}
                initial={prefersReduced ? false : { opacity: 0, x: 18, y: -8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-5 left-4 sm:left-auto sm:-right-6 bg-white/95 backdrop-blur-md text-[#101D46] rounded-2xl px-4 py-3.5 shadow-[0_18px_40px_rgba(16,29,70,0.26)] border border-white/60 flex items-center gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF8A24] to-[#F04E37] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="pr-2">
                  <p className="font-display font-bold text-[14px] leading-tight text-[#101D46]">
                    Amalfi Coast, Italy
                  </p>
                  <p className="text-[12px] text-[#667085]">Destination Inspiration</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Organic Section Transition into White/Cream */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[1px] left-0 right-0 leading-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 84"
          className="w-full h-10 sm:h-14 lg:h-[76px] fill-[#FFF8F0]"
          preserveAspectRatio="none"
        >
          <path d="M0,48 C280,96 580,4 940,44 C1180,70 1330,36 1440,18 L1440,84 L0,84 Z" />
        </svg>
      </div>
    </section>
  );
}
