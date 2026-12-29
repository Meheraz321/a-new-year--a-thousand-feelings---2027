import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { DREAMS_2027, DreamItem } from '../config/newYearConfig';
import { DreamImage } from './DreamImage';

function EditorialIllustration({ type }: { type: 'laughter' | 'dreams' }) {
  if (type === 'laughter') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#211A3A] via-[#150F24] to-[#4A1029]/85 overflow-hidden">
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="warmGlowA" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#D6B477" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#D98AAB" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#090811" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#warmGlowA)" />
          {/* Two gently interlocking golden champagne rings */}
          <circle cx="176" cy="150" r="64" fill="none" stroke="#D6B477" strokeWidth="1.4" opacity="0.7" />
          <circle cx="224" cy="150" r="64" fill="none" stroke="#D98AAB" strokeWidth="1.4" opacity="0.65" />
          <circle cx="200" cy="150" r="98" fill="none" stroke="#FFF5EB" strokeWidth="0.6" opacity="0.2" strokeDasharray="3 7" />
          {/* Spark stars */}
          <path d="M200 72 L203 83 L214 86 L203 89 L200 100 L197 89 L186 86 L197 83 Z" fill="#FFF5EB" opacity="0.88" />
          <circle cx="122" cy="96" r="2.2" fill="#D6B477" opacity="0.75" />
          <circle cx="278" cy="108" r="1.8" fill="#D98AAB" opacity="0.8" />
          <circle cx="138" cy="212" r="1.6" fill="#FFF5EB" opacity="0.6" />
          <circle cx="268" cy="204" r="2.4" fill="#D6B477" opacity="0.65" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#120E24] via-[#211A3A] to-[#4A1029]/75 overflow-hidden">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="northStarGlow" cx="50%" cy="38%" r="55%">
            <stop offset="0%" stopColor="#FFF5EB" stopOpacity="0.28" />
            <stop offset="40%" stopColor="#D6B477" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#090811" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#northStarGlow)" />
        {/* Constellation lines rising toward horizon star */}
        <path
          d="M80 230 Q145 190 200 108 Q255 190 320 230"
          fill="none"
          stroke="#D6B477"
          strokeWidth="1.2"
          opacity="0.55"
        />
        <line x1="200" y1="60" x2="200" y2="245" stroke="#FFF5EB" strokeWidth="0.6" opacity="0.2" strokeDasharray="4 6" />
        {/* Horizon crescent arcs */}
        <path d="M50 235 Q200 198 350 235" fill="none" stroke="#D98AAB" strokeWidth="1" opacity="0.45" />
        <path d="M90 252 Q200 225 310 252" fill="none" stroke="#D6B477" strokeWidth="0.8" opacity="0.32" />
        {/* Rising North Star */}
        <path d="M200 72 L205 98 L231 103 L205 108 L200 134 L195 108 L169 103 L195 98 Z" fill="#D6B477" />
        <circle cx="145" cy="182" r="2.8" fill="#FFF5EB" opacity="0.85" />
        <circle cx="255" cy="182" r="2.8" fill="#FFF5EB" opacity="0.85" />
        <circle cx="110" cy="138" r="1.8" fill="#D98AAB" opacity="0.7" />
        <circle cx="290" cy="144" r="1.8" fill="#D6B477" opacity="0.7" />
      </svg>
    </div>
  );
}

export function Dreams2027() {
  const [selectedDream, setSelectedDream] = useState<DreamItem | null>(null);

  useEffect(() => {
    if (!selectedDream) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDream(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDream]);

  return (
    <section id="dreams" className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-18">
          <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
            Our Dreams for 2027
          </p>
          <h2
            className="font-bangla text-2xl sm:text-4xl text-[#FFF5EB] font-normal leading-snug"
            style={{ textWrap: 'balance' }}
          >
            চলো, ২০২৭-কে একটু সুন্দর করে তুলি...
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#C8B9AE] max-w-xl mx-auto">
            Nothing loud or unreachable—just honest moments worth remembering together.
          </p>
          <div className="hairline-divider w-24 sm:w-28 mx-auto mt-5 sm:mt-6" aria-hidden="true" />
        </div>

        {/* Dynamic symmetric editorial Bento grid — zero orphan cards across all breakpoints */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {DREAMS_2027.map((dream, idx) => {
            const isHeroWide = idx === 0;
            const isClosingWide = idx === DREAMS_2027.length - 1;
            const spanClasses = isHeroWide
              ? 'sm:col-span-2 aspect-[16/10] sm:aspect-[2/1]'
              : isClosingWide
                ? 'lg:col-span-2 aspect-[16/10] sm:aspect-[4/3] lg:aspect-[2/1]'
                : 'aspect-[16/10] sm:aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[260px]';
            return (
              <motion.button
                key={dream.id}
                type="button"
                onClick={() => setSelectedDream(dream)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.7, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#D6B477]/18 bg-[#120F20] text-left cursor-pointer transition-all duration-300 hover:border-[#D6B477]/50 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477] ${spanClasses}`}
              >
                {dream.image ? (
                  <DreamImage
                    src={dream.image}
                    alt={dream.title}
                    fallbackTitle={dream.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                    <EditorialIllustration type={dream.illustrationType ?? 'dreams'} />
                  </div>
                )}

                {/* Measured dark scrim for WCAG legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090811]/92 via-[#090811]/38 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7">
                  <p className="font-bangla text-xs sm:text-sm text-[#D6B477] mb-1">
                    {dream.banglaCaption}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl text-[#FFF5EB] leading-tight">
                    {dream.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox viewer */}
      <AnimatePresence>
        {selectedDream && (
          <motion.div
            key="dream-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedDream(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#05040A]/86 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="dream-lightbox-title"
              className="relative w-full max-w-2xl max-h-[88dvh] overflow-y-auto rounded-2xl sm:rounded-3xl border border-[#D6B477]/32 bg-[#120F20] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setSelectedDream(null)}
                aria-label="Close memory view"
                className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#090811]/78 border border-[#FFF5EB]/25 text-[#FFF5EB] hover:border-[#D6B477] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden">
                {selectedDream.image ? (
                  <DreamImage
                    src={selectedDream.image}
                    alt={selectedDream.title}
                    fallbackTitle={selectedDream.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <EditorialIllustration type={selectedDream.illustrationType ?? 'dreams'} />
                )}
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-bangla text-xs sm:text-sm text-[#D6B477] mb-1.5">
                  {selectedDream.banglaCaption}
                </p>
                <h3
                  id="dream-lightbox-title"
                  className="font-display text-2xl sm:text-3xl text-[#FFF5EB] mb-3"
                >
                  {selectedDream.title}
                </h3>
                <p className="text-sm sm:text-base text-[#C8B9AE] leading-relaxed">
                  {selectedDream.description}
                </p>
                {selectedDream.quote && (
                  <div className="mt-5 pt-4 border-t border-[#D6B477]/16">
                    <p className="font-bangla text-[15px] sm:text-base leading-[1.85] text-[#FFF5EB]/90">
                      “{selectedDream.quote}”
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
