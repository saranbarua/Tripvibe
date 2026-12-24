import { Check, Compass, Eye, MapPin } from 'lucide-react';
import { MEDIA, WHY_CHOOSE_ITEMS } from '../data/tripvibeData';
import { Reveal } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="relative bg-white py-24 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Editorial Travel Lifestyle Photograph */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -right-5 w-full h-full rounded-[30px] bg-[#EAF4FF] -z-0"
              />
              <div className="relative z-10 rounded-[28px] overflow-hidden shadow-[0_22px_54px_rgba(16,29,70,0.14)] aspect-[4/5] bg-[#183B78]">
                <img
                  src={MEDIA.aboutBalcony}
                  alt="Travel journal, camera, and morning espresso overlooking a turquoise alpine lake"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101D46]/55 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <div className="inline-flex items-center gap-2 text-[13px] font-medium">
                    <MapPin className="w-4 h-4 text-[#FF8A24]" aria-hidden="true" />
                    <span>Crafted Around Your Pace</span>
                  </div>
                  <span className="text-[12px] text-white/75">TripVibe Journal</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Side: Editorial Story, Mission, Vision & Why Choose Us */}
          <div className="lg:col-span-7 space-y-10">
            <Reveal>
              <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#183B78] mb-3">
                About TripVibe
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.1] tracking-[-0.02em] text-[#101D46]">
                More Than Travel.
                <br />
                It&apos;s Your Vibe.
              </h2>

              <div className="font-bn text-[16.5px] sm:text-[17.5px] leading-[1.85] text-[#475467] mt-6 space-y-4">
                <p>
                  TripVibe একটি travel service brand, যেখানে আমরা আপনার ভ্রমণ পরিকল্পনাকে আরও সহজ,
                  সুন্দর ও গোছানো করতে কাজ করি।
                </p>
                <p>
                  Visa assistance থেকে শুরু করে air ticket, hotel booking এবং international travel
                  support — প্রতিটি ধাপে আপনার প্রয়োজন অনুযায়ী সহযোগিতা দেওয়াই আমাদের লক্ষ্য।
                </p>
              </div>
            </Reveal>

            {/* Our Mission & Our Vision */}
            <Reveal
              delay={0.08}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-[#101D46]/10"
            >
              <div className="space-y-2.5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FFF3E6] text-[#C8530E] mb-1">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-[19px] text-[#101D46]">Our Mission</h3>
                <p className="text-[14.5px] leading-relaxed text-[#667085]">
                  To make international travel planning clear, organized, and stress-free through
                  honest guidance, responsive communication, and dependable documentation support.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EAF4FF] text-[#183B78] mb-1">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-[19px] text-[#101D46]">Our Vision</h3>
                <p className="text-[14.5px] leading-relaxed text-[#667085]">
                  To be a trusted travel companion where every traveler feels informed, confident,
                  and genuinely supported—from their first inquiry to their return home.
                </p>
              </div>
            </Reveal>

            {/* Why Choose TripVibe */}
            <Reveal delay={0.14} className="pt-8 border-t border-[#101D46]/10">
              <h3 className="font-display font-bold text-[22px] text-[#101D46] mb-6">
                Why Choose TripVibe
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-[#FF8A24] to-[#F04E37] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display font-semibold text-[15.5px] text-[#101D46]">
                        {item.title}
                      </p>
                      <p className="text-[13.5px] leading-relaxed text-[#667085] mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
