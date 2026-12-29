import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { HERO_MOON_IMAGE } from '../config/newYearConfig';
import { DreamImage } from './DreamImage';

interface FinalSurpriseProps {
  year: number;
  finalMessage: string;
  senderName: string;
  onCelebrate: () => void;
}

export function FinalSurprise({
  year,
  finalMessage,
  senderName,
  onCelebrate,
}: FinalSurpriseProps) {
  const [revealed, setRevealed] = useState(false);

  const lines = finalMessage
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const handleReveal = () => {
    setRevealed(true);
    onCelebrate();
  };

  return (
    <section
      id="finale"
      className="relative z-10 min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-24 sm:py-32 pb-36 sm:pb-40 text-center"
    >
      {/* Distant moonlit sky backdrop */}
      <div className="absolute inset-0 z-0">
        <DreamImage
          src={HERO_MOON_IMAGE}
          alt="Serene midnight sky over quiet ocean water"
          className="w-full h-full object-cover object-bottom opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 8, 17, 1) 0%, rgba(16, 12, 30, 0.72) 45%, rgba(74, 16, 41, 0.35) 80%, rgba(9, 8, 17, 0.98) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">
        {!revealed ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
            className="flex flex-col items-center"
          >
            <p className="font-display italic text-lg sm:text-2xl text-[#C8B9AE] mb-2.5 sm:mb-3">
              Before {year} begins...
            </p>
            <h2
              className="font-display text-[clamp(2.4rem,9vw,4rem)] text-champagne-gradient font-normal leading-tight mb-8 sm:mb-10"
              style={{ textWrap: 'balance' }}
            >
              One Last Thing...
            </h2>
            <button
              type="button"
              onClick={handleReveal}
              className="moon-glow-button inline-flex items-center justify-center gap-2.5 rounded-full min-h-[48px] px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[#FFF5EB] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
            >
              <Heart className="w-4 h-4 text-[#D98AAB]" />
              <span>Read My Final Message ❤️</span>
            </button>
          </motion.div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="space-y-3.5 sm:space-y-5 font-bangla text-[15px] sm:text-lg md:text-xl leading-[1.9] sm:leading-[1.95] text-[#FFF5EB]/92 max-w-xl mx-auto mb-12 sm:mb-14">
              {lines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: i * 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    line.includes('Happy New Year') || line.includes('তুমি ভালো থেকো')
                      ? 'text-[#D6B477]'
                      : ''
                  }
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: lines.length * 0.28 + 0.25 }}
              className="flex flex-col items-center"
            >
              <div className="hairline-divider w-28 sm:w-36 mb-8 sm:mb-10" aria-hidden="true" />
              <p className="font-display text-[clamp(3.8rem,14vw,9rem)] leading-none text-champagne-gradient tracking-tight">
                {year}
              </p>
              <p
                className="mt-4 font-display italic text-lg sm:text-2xl text-[#FFF5EB]/90 max-w-md"
                style={{ textWrap: 'balance' }}
              >
                May this year bring you everything your heart deserves.
              </p>

              <button
                type="button"
                onClick={onCelebrate}
                className="mt-8 sm:mt-9 inline-flex items-center justify-center gap-2 rounded-full border border-[#D6B477]/45 bg-[#211A3A]/60 min-h-[44px] px-6 py-2.5 text-xs font-medium text-[#FFF5EB] hover:border-[#D6B477] hover:bg-[#4A1029]/65 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D6B477]" />
                <span>Send More Fireworks</span>
              </button>

              <footer className="mt-12 sm:mt-16 text-[11px] sm:text-xs text-[#C8B9AE]/72 space-y-1.5 max-w-sm">
                <p>Made with love, memories, and a thousand unspoken feelings.</p>
                <p>Dedicated by {senderName}</p>
              </footer>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
