import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/tripvibeData';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello TripVibe! I would like to speak with a travel consultant.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TripVibe on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-gradient-to-r from-[#FF8A24] to-[#F04E37] text-white font-display font-semibold text-[14px] shadow-[0_12px_28px_rgba(240,78,55,0.42)] hover:shadow-[0_16px_34px_rgba(240,78,55,0.52)] hover:scale-[1.03] active:scale-[0.97] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101D46]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
