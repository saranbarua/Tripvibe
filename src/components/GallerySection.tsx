import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react';
import {
  GALLERY_DESTINATIONS,
  type GalleryDestination,
  type GalleryRegion,
} from '../data/tripvibeData';
import { Reveal } from './MotionPrimitives';

const REGIONS: GalleryRegion[] = ['All', 'Europe', 'Asia'];

function ArchitecturalLandmarkPlate({
  destination,
}: {
  destination: GalleryDestination;
}) {
  const theme = destination.editorialTheme!;
  const accent = theme.accentColor;

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${theme.gradient} flex flex-col justify-between p-6 text-white overflow-hidden`}
    >
      {/* Subtle architectural fine-line SVG motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 260"
        className="absolute inset-0 w-full h-full opacity-28 transition-transform duration-700 group-hover:scale-105"
        preserveAspectRatio="xMidYMax slice"
      >
        <g fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {theme.landmarkType === 'paris' && (
            <>
              <path d="M160 28 L152 92 L134 170 L104 252" />
              <path d="M160 28 L168 92 L186 170 L216 252" />
              <path d="M138 252 A22 28 0 0 1 182 252" />
              <line x1="126" y1="184" x2="194" y2="184" />
              <line x1="143" y1="118" x2="177" y2="118" />
              <line x1="154" y1="68" x2="166" y2="68" />
              <circle cx="248" cy="64" r="24" strokeDasharray="3 5" />
            </>
          )}
          {theme.landmarkType === 'turkey' && (
            <>
              <ellipse cx="116" cy="96" rx="34" ry="40" />
              <path d="M98 130 L104 148 L128 148 L134 130" />
              <ellipse cx="218" cy="72" rx="22" ry="26" />
              <path d="M206 94 L210 106 L226 106 L230 94" />
              <ellipse cx="256" cy="142" rx="16" ry="19" />
              <path d="M0 226 Q75 186 146 218 T320 202" />
              <path d="M0 248 Q110 212 204 236 T320 224" />
            </>
          )}
          {theme.landmarkType === 'malaysia' && (
            <>
              <path d="M116 252 L116 102 L124 88 L130 56 L136 88 L144 102 L144 252" />
              <path d="M176 252 L176 102 L184 88 L190 56 L196 88 L204 102 L204 252" />
              <line x1="144" y1="156" x2="176" y2="156" strokeWidth="2.5" />
              <line x1="144" y1="162" x2="176" y2="162" />
              <line x1="60" y1="252" x2="260" y2="252" />
              <circle cx="246" cy="54" r="22" strokeDasharray="3 5" />
            </>
          )}
          {theme.landmarkType === 'india' && (
            <>
              <path d="M118 252 L118 172 L202 172 L202 252" />
              <path d="M132 172 C122 132, 160 112, 160 92 C160 112, 198 132, 188 172" />
              <line x1="160" y1="74" x2="160" y2="92" />
              <path d="M144 252 L144 206 A16 16 0 0 1 176 206 L176 252" />
              <path d="M84 252 L84 148 L92 148 L92 252" />
              <path d="M228 252 L228 148 L236 148 L236 252" />
              <line x1="56" y1="252" x2="264" y2="252" />
            </>
          )}
        </g>
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-[0.12em] uppercase text-white/75 tabular-nums">
        <span>{destination.region}</span>
        <span>{theme.coordinates}</span>
      </div>

      <div className="relative z-10 pt-10">
        <p className="text-[12px] font-medium text-white/80 flex items-center gap-1.5 mb-1">
          <MapPin className="w-3.5 h-3.5 text-[#FF8A24]" aria-hidden="true" />
          <span>{destination.spot}</span>
        </p>
        <p className="font-display font-extrabold text-[26px] leading-tight text-white">
          {destination.country}
        </p>
        <p className="text-[12px] text-white/70 mt-1">Editorial Destination Plate</p>
      </div>
    </div>
  );
}

export function GallerySection() {
  const [region, setRegion] = useState<GalleryRegion>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const filtered =
    region === 'All'
      ? GALLERY_DESTINATIONS
      : GALLERY_DESTINATIONS.filter((d) => d.region === region);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filtered.length]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative bg-white py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#F04E37] mb-3">
              Destination Gallery
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#101D46]">
              Get Inspired. Explore More.
            </h2>
            <p className="text-[15px] text-[#667085] mt-3 max-w-xl">
              Visual inspiration from destinations travelers love to explore. These examples reflect
              global travel inspiration rather than guaranteed tour operation in every location.
            </p>
          </div>

          {/* Interactive Region Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter destinations by region"
            className="inline-flex items-center gap-1 p-1.5 rounded-full bg-[#EAF4FF] border border-[#101D46]/8 self-start md:self-auto"
          >
            {REGIONS.map((item) => {
              const isSelected = region === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setRegion(item);
                    setLightboxIndex(null);
                  }}
                  className={`px-5 py-2 rounded-full text-[13.5px] font-semibold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A24] ${
                    isSelected
                      ? 'bg-[#101D46] text-white shadow-sm'
                      : 'text-[#667085] hover:text-[#101D46]'
                  }`}
                >
                  {item === 'All' ? 'All Destinations' : item}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((dest, idx) => (
              <motion.button
                key={dest.id}
                layout
                type="button"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: prefersReduced ? 0.1 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative block w-full break-inside-avoid rounded-[26px] overflow-hidden shadow-[0_12px_34px_rgba(16,29,70,0.08)] hover:shadow-[0_22px_48px_rgba(16,29,70,0.16)] transition-shadow text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF8A24] ${dest.aspectClass}`}
                aria-label={`View ${dest.country} — ${dest.spot}`}
              >
                {dest.image ? (
                  <>
                    <img
                      src={dest.image}
                      alt={`${dest.spot}, ${dest.country}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101D46]/80 via-[#101D46]/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[12px] font-medium text-[#EAF4FF]/85 flex items-center gap-1.5 mb-1">
                          <MapPin className="w-3.5 h-3.5 text-[#FF8A24]" aria-hidden="true" />
                          <span>{dest.spot}</span>
                        </p>
                        <h3 className="font-display font-bold text-[22px] leading-tight text-white">
                          {dest.country}
                        </h3>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </>
                ) : (
                  <ArchitecturalLandmarkPlate destination={dest} />
                )}
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            key="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[95] bg-[#0B1430]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.country} preview`}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
              }}
              aria-label="Previous destination"
              className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % filtered.length);
              }}
              aria-label="Next destination"
              className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: prefersReduced ? 0.1 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#101D46] rounded-[28px] overflow-hidden border border-white/12 shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-8 aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#183B78] overflow-hidden">
                {activeItem.image ? (
                  <img
                    src={activeItem.image}
                    alt={`${activeItem.spot}, ${activeItem.country}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <ArchitecturalLandmarkPlate destination={activeItem} />
                )}
              </div>

              <div className="md:col-span-4 p-7 sm:p-8 flex flex-col justify-between gap-6 text-white">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A24] mb-2">
                    {activeItem.region} · Inspiration
                  </p>
                  <h3 className="font-display font-extrabold text-[28px] leading-tight text-white">
                    {activeItem.country}
                  </h3>
                  <p className="text-[14px] text-[#EAF4FF]/80 mt-1">{activeItem.spot}</p>
                  <p className="text-[14.5px] leading-relaxed text-white/75 mt-5">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-white/12 text-[12.5px] text-white/60 tabular-nums">
                  <span>
                    {lightboxIndex + 1} / {filtered.length}
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setLightboxIndex(null)}
                    className="font-semibold text-[#FF8A24] hover:text-[#FFB36B] transition-colors"
                  >
                    Ask About Travel →
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
