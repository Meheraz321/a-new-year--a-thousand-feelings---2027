import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, RotateCcw } from 'lucide-react';

interface SecretSurpriseProps {
  secretMessage: string;
  onCelebrate: () => void;
}

const BURST_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 110 + (i % 3) * 42;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 30,
    size: i % 3 === 0 ? 5 : 3,
    color: i % 2 === 0 ? '#D6B477' : '#D98AAB',
    delay: (i % 5) * 0.05,
  };
});

export function SecretSurprise({ secretMessage, onCelebrate }: SecretSurpriseProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    onCelebrate();
  };

  return (
    <section
      id="surprise"
      className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      {/* Subtle dark atmospheric pool */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(74, 16, 41, 0.24) 0%, rgba(9, 8, 17, 0) 62%)',
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
          Interactive Secret Surprise
        </p>
        <h2
          className="font-bangla text-2xl sm:text-4xl text-[#FFF5EB] font-normal leading-snug mb-12 sm:mb-14"
          style={{ textWrap: 'balance' }}
        >
          তোমার জন্য একটা ছোট্ট সারপ্রাইজ লুকিয়ে রেখেছি...
        </h2>

        {/* 3D Interactive Envelope Stage */}
        <div className="relative flex flex-col items-center justify-center min-h-[260px] sm:min-h-[300px]">
          {/* Emerging golden light glow when opened */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isOpen ? 0.95 : 0.22,
              scale: isOpen ? 1.2 : 0.85,
            }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,360px)] h-[240px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(214, 180, 119, 0.36) 0%, rgba(217, 138, 171, 0.14) 44%, transparent 72%)',
            }}
          />

          {/* Floating particle burst on open */}
          <AnimatePresence>
            {isOpen &&
              BURST_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  aria-hidden="true"
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: [0, 1, 0], x: p.x, y: p.y, scale: [0.4, 1.2, 0.5] }}
                  transition={{ duration: 1.45, delay: p.delay, ease: 'easeOut' }}
                  className="pointer-events-none absolute rounded-full"
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                  }}
                />
              ))}
          </AnimatePresence>

          {/* 3D Envelope Body */}
          <div className="perspective-1200 relative w-[min(88vw,380px)] aspect-[360/220] select-none">
            {/* Back envelope interior */}
            <div
              className="absolute inset-0 rounded-2xl border border-[#D6B477]/35 shadow-[0_28px_70px_rgba(0,0,0,0.6)]"
              style={{
                background: 'linear-gradient(160deg, #25193B 0%, #160F26 100%)',
              }}
            />

            {/* Peeking parchment card */}
            <motion.div
              animate={{
                y: isOpen ? '-26%' : '0%',
                scale: isOpen ? 0.96 : 0.92,
                opacity: isOpen ? 1 : 0.72,
              }}
              transition={{ duration: 0.85, delay: isOpen ? 0.2 : 0, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-4 top-4 bottom-4 rounded-xl border border-[#D6B477]/40 flex flex-col items-center justify-center px-4 text-center"
              style={{
                background: 'linear-gradient(180deg, #FFF5EB 0%, #EFE2D1 100%)',
              }}
            >
              <span className="font-display italic text-base sm:text-lg text-[#4A1029]">
                For You, With All My Heart
              </span>
              <span className="mt-1 text-[11px] tracking-[0.18em] text-[#7B5233]">
                2027
              </span>
            </motion.div>

            {/* Front pocket fold triangles */}
            <svg
              viewBox="0 0 360 220"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl overflow-hidden"
            >
              <path d="M0,0 L180,118 L0,220 Z" fill="#1F1634" opacity="0.98" />
              <path d="M360,0 L180,118 L360,220 Z" fill="#1A122B" opacity="0.98" />
              <path d="M0,220 L180,104 L360,220 Z" fill="#2A1734" stroke="rgba(214,180,119,0.28)" strokeWidth="1" />
            </svg>

            {/* Animated Top Flap */}
            <motion.div
              animate={{ rotateX: isOpen ? -175 : 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
              className="absolute inset-x-0 top-0 h-[57%] z-20 pointer-events-none"
            >
              <svg viewBox="0 0 360 125" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M2,2 L358,2 L180,120 Z"
                  fill="#2C1838"
                  stroke="rgba(214,180,119,0.45)"
                  strokeWidth="1.2"
                />
              </svg>
              {/* Wax gold heart seal */}
              {!isOpen && (
                <div className="absolute left-1/2 bottom-[6%] -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#D6B477] to-[#9A743B] border border-[#FFF5EB]/60 shadow-[0_6px_18px_rgba(214,180,119,0.4)] flex items-center justify-center text-[#3A0C20] font-display text-sm">
                  ♥
                </div>
              )}
            </motion.div>
          </div>

          {/* Open / Replay Action */}
          <div className="mt-9 sm:mt-10">
            {!isOpen ? (
              <button
                type="button"
                onClick={handleOpen}
                className="moon-glow-button inline-flex items-center justify-center gap-2.5 rounded-full min-h-[48px] px-7 py-3.5 text-sm sm:text-base font-medium text-[#FFF5EB] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
              >
                <MailOpen className="w-4 h-4 text-[#D6B477]" />
                <span>Open Your Surprise 💌</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FFF5EB]/20 min-h-[42px] px-5 py-2 text-xs text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D6B477]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D6B477]" />
                Fold Envelope Again
              </button>
            )}
          </div>
        </div>

        {/* Revealed Secret Message */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="secret-message-card"
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 sm:mt-12 rounded-2xl sm:rounded-3xl p-6 sm:p-11 md:p-12 border border-[#D6B477]/35 shadow-[0_30px_70px_rgba(0,0,0,0.55)] text-left"
              style={{
                background:
                  'linear-gradient(160deg, rgba(38, 22, 48, 0.9) 0%, rgba(16, 12, 28, 0.96) 70%, rgba(74, 16, 41, 0.72) 100%)',
              }}
            >
              <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#D6B477] mb-4 sm:mb-5 text-center">
                A Secret Kept Just for You
              </p>
              <p className="font-bangla text-[15px] sm:text-lg md:text-xl leading-[1.95] sm:leading-[2] text-[#FFF5EB]/94 whitespace-pre-wrap text-center max-w-xl mx-auto">
                {secretMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
