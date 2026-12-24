import { Mail, MessageCircle, UserRound } from 'lucide-react';
import { TEAM_MEMBERS, buildWhatsAppUrl } from '../data/tripvibeData';
import { Reveal } from './MotionPrimitives';

export function TeamSection() {
  const contactHref = buildWhatsAppUrl('Hello TripVibe! I would like to connect with your team.');

  return (
    <section
      id="team"
      className="relative bg-[#EAF4FF]/65 py-24 lg:py-28 border-y border-[#101D46]/6"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#183B78] mb-3">
              Our Team
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] tracking-[-0.02em] text-[#101D46]">
              Meet the People Behind TripVibe.
            </h2>
            <p className="text-[16px] text-[#667085] mt-3">
              Real people. Personal support. Better journeys.
            </p>
          </div>
          <p className="text-[13.5px] text-[#667085] max-w-sm">
            Team names and verified portraits below are editable placeholders ready to be updated
            with official staff profiles.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.06}>
              <article className="group h-full bg-white rounded-[24px] overflow-hidden border border-[#101D46]/8 shadow-[0_8px_24px_rgba(16,29,70,0.04)] hover:shadow-[0_18px_38px_rgba(16,29,70,0.10)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                {/* Honest Studio Photo Placeholder Frame */}
                <div className="relative aspect-[4/4.2] bg-gradient-to-br from-[#F4F8FD] to-[#E6EEF9] overflow-hidden flex flex-col items-center justify-center p-6 border-b border-[#101D46]/6">
                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.accentGradient} text-white flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-105`}
                  >
                    <UserRound className="w-9 h-9" aria-hidden="true" />
                  </div>
                  <span className="mt-4 text-[12px] font-medium text-[#667085]">
                    Photo Placeholder
                  </span>

                  {/* Hover Action Links */}
                  <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250">
                    <a
                      href={contactHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Message TripVibe regarding ${member.roleTitle}`}
                      className="w-9 h-9 rounded-full bg-white text-[#101D46] shadow-md flex items-center justify-center hover:text-[#FF8A24] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#contact"
                      aria-label={`Send inquiry to ${member.roleTitle}`}
                      className="w-9 h-9 rounded-full bg-white text-[#101D46] shadow-md flex items-center justify-center hover:text-[#FF8A24] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-semibold text-[#F04E37] mb-1">
                      {member.roleTitle}
                    </p>
                    <h3 className="font-display font-bold text-[15.5px] leading-snug text-[#101D46]">
                      {member.displayName}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#667085] mt-2">
                      {member.intro}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
