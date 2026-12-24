import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND, NAV_ITEMS, buildWhatsAppUrl } from '../data/tripvibeData';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  const quickWhatsApp = buildWhatsAppUrl(
    'Hello TripVibe! I would like to ask about your travel and visa consultancy services.'
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_30px_rgba(16,29,70,0.08)] border-b border-[#101D46]/8 py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Exact uploaded TripVibe logo */}
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24] rounded-xl"
            aria-label="TripVibe Home"
          >
            <BrandLogo onDark={!isScrolled} size={isScrolled ? 'sm' : 'md'} />
          </a>

          {/* Zone 2: Primary navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24] rounded ${
                    isScrolled
                      ? isActive
                        ? 'text-[#101D46] font-semibold'
                        : 'text-[#667085] hover:text-[#101D46]'
                      : isActive
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: prefersReduced ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF8A24] to-[#F04E37]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold text-white bg-gradient-to-r from-[#FF8A24] to-[#F04E37] shadow-[0_8px_20px_rgba(240,78,55,0.28)] hover:shadow-[0_10px_24px_rgba(240,78,55,0.38)] hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF8A24]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24] ${
                isScrolled
                  ? 'text-[#101D46] hover:bg-[#EAF4FF]'
                  : 'text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-[#101D46]/60 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              key="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: prefersReduced ? 0.1 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[80] w-[min(86vw,340px)] bg-white shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#101D46]/8">
                <BrandLogo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#101D46] hover:bg-[#EAF4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Mobile Links" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={() => handleNavClick(item.id)}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-[15px] font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EAF4FF] text-[#101D46] font-semibold'
                              : 'text-[#667085] hover:bg-[#FFF8F0] hover:text-[#101D46]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              className="w-2 h-2 rounded-full bg-gradient-to-r from-[#FF8A24] to-[#F04E37]"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="p-5 border-t border-[#101D46]/8 bg-[#FFF8F0] space-y-3">
                <a
                  href={`tel:${BRAND.phone1Display.replace(/[\s-]/g, '')}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[#101D46]/8 text-[#101D46] text-sm font-medium hover:border-[#FF8A24]/50 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF8A24]" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phone1Display}</span>
                </a>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#FF8A24] to-[#F04E37] shadow-md"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
