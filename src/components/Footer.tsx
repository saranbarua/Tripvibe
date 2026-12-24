import { Facebook, MessageCircle, Phone } from 'lucide-react';
import { BRAND, NAV_ITEMS, SERVICES, buildWhatsAppUrl } from '../data/tripvibeData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1430] text-white border-t border-white/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" aria-label="TripVibe Home" className="inline-block">
              <BrandLogo onDark size="md" />
            </a>
            <p className="font-display font-bold text-[15px] text-[#FF8A24]">
              {BRAND.tagline}
            </p>
            <p className="text-[14px] leading-relaxed text-white/70 max-w-xs">
              Travel consultancy, visa documentation support, air ticket &amp; hotel booking, tour
              planning, and overseas work permit guidance — built around your journey.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-[14px] tracking-[0.08em] uppercase text-white/90 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/68">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="hover:text-[#FF8A24] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-[14px] tracking-[0.08em] uppercase text-white/90 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/68">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={service.id === 'work-permit' ? '#work-permit' : '#services'}
                    className="hover:text-[#FF8A24] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-display font-bold text-[14px] tracking-[0.08em] uppercase text-white/90 mb-4">
              Contact
            </h3>
            <a
              href={`tel:${BRAND.phone1Display.replace(/[\s-]/g, '')}`}
              className="flex items-center gap-2.5 text-[14px] text-white/75 hover:text-[#FF8A24] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#FF8A24] shrink-0" aria-hidden="true" />
              <span>{BRAND.phone1Display}</span>
            </a>
            <a
              href={`tel:${BRAND.phone2Display.replace(/[\s-]/g, '')}`}
              className="flex items-center gap-2.5 text-[14px] text-white/75 hover:text-[#FF8A24] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#FF8A24] shrink-0" aria-hidden="true" />
              <span>{BRAND.phone2Display}</span>
            </a>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={buildWhatsAppUrl('Hello TripVibe! I would like to inquire about travel support.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with TripVibe on WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF8A24] text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TripVibe Facebook Page"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-white/55">
          <p className="tabular-nums">
            © {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p>Made for journeys. Built around your vibe.</p>
        </div>
      </div>
    </footer>
  );
}
