import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { HERO_MOON_IMAGE, MAIN_EMOTIONAL_QUOTE } from '../config/newYearConfig';
import { CountdownState, padTwo } from '../hooks/useDhakaCountdown';
import { DreamImage } from './DreamImage';

interface HeroSectionProps {
  year: number;
  countdown: CountdownState;
  onCelebrate: () => void;
}

export function HeroSection({ year, countdown, onCelebrate }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-28 sm:pb-32 text-center"
    >
      {/* Full-bleed moonlit midnight backdrop */}
      <div className="absolute inset-0 z-0">
        <DreamImage
          src={HERO_MOON_IMAGE}
          alt="Full moon glowing softly above calm midnight waters"
          priority
          className="w-full h-full object-cover object-center opacity-70 scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 8, 17, 0.72) 0%, rgba(9, 8, 17, 0.38) 38%, rgba(33, 26, 58, 0.5) 70%, rgba(9, 8, 17, 0.98) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 34%, rgba(214, 180, 119, 0.14) 0%, transparent 55%)',
          }}
        />
      </div>

      {/* Foreground poetry & countdown */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-[11px] sm:text-xs md:text-sm tracking-[0.14em] sm:tracking-[0.22em] text-[#D6B477] mb-4 sm:mb-5 max-w-xl"
          style={{ textWrap: 'balance' }}
        >
          <span>A New Year Begins, But Some Feelings Never Change</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.25 }}
          className="flex flex-col items-center"
        >
          <span className="font-display text-sm sm:text-xl md:text-2xl tracking-[0.26em] sm:tracking-[0.34em] text-[#FFF5EB]/90 uppercase mb-1">
            Happy New Year
          </span>
          <h1 className="font-display text-[clamp(3.75rem,14vw,9.5rem)] leading-[0.92] font-normal tracking-tight text-champagne-gradient drop-shadow-[0_12px_40px_rgba(214,180,119,0.22)]">
            {year}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.45 }}
          className="mt-5 sm:mt-6 font-bangla text-[clamp(1.2rem,4.5vw,1.95rem)] leading-[1.6] text-[#FFF5EB] max-w-2xl"
          style={{ textWrap: 'balance' }}
        >
          নতুন বছর, নতুন চাঁদ...
          <br />
          কিন্তু আমার কিছু প্রিয় অনুভূতি আজও তোমাকে ঘিরেই।
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.6 }}
          className="mt-3 sm:mt-4 font-display italic text-base sm:text-lg md:text-xl text-[#D98AAB]/95 max-w-lg"
          style={{ textWrap: 'balance' }}
        >
          To someone who makes ordinary moments feel extraordinary.
        </motion.p>

        {/* Live Asia/Dhaka countdown or welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.75 }}
          className="mt-8 sm:mt-10 glass-panel rounded-2xl px-4 sm:px-9 py-4 sm:py-5 max-w-xl w-full"
        >
          {countdown.isNewYear ? (
            <p className="font-display text-xl sm:text-3xl text-champagne-gradient py-1 leading-snug" style={{ textWrap: 'balance' }}>
              Welcome to {year} — A New Chapter of Beautiful Feelings.
            </p>
          ) : (
            <div className="flex flex-col items-center">
              <div className="grid grid-cols-4 divide-x divide-[#D6B477]/15 w-full tabular-nums">
                {[
                  { label: 'Days', value: padTwo(countdown.days) },
                  { label: 'Hours', value: padTwo(countdown.hours) },
                  { label: 'Minutes', value: padTwo(countdown.minutes) },
                  { label: 'Seconds', value: padTwo(countdown.seconds) },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center px-1 sm:px-3">
                    <span className="font-body font-normal text-[clamp(1.5rem,5.5vw,2.55rem)] tracking-[-0.02em] text-[#FFF5EB] leading-none tabular-nums">
                      {item.value}
                    </span>
                    <span className="mt-2 text-[10px] sm:text-[11px] tracking-[0.1em] sm:tracking-[0.14em] text-[#D6B477]/85">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3.5 sm:mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] sm:text-xs text-[#C8B9AE]/80 tabular-nums">
                <span>Asia/Dhaka</span>
                <span className="text-[#FFF5EB]/25" aria-hidden="true">·</span>
                <span>{countdown.dhakaClockLabel}</span>
                <span className="text-[#FFF5EB]/25 hidden sm:inline" aria-hidden="true">·</span>
                <span className="w-full sm:w-auto">Until 1 January {year}</span>
              </p>
            </div>
          )}
        </motion.div>

        {/* Quiet emotional thesis quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.95 }}
          className="mt-7 sm:mt-8 font-bangla text-[14px] sm:text-[15px] md:text-base leading-[1.9] text-[#FFF5EB]/80 max-w-2xl px-1"
        >
          {MAIN_EMOTIONAL_QUOTE}
        </motion.p>

        {/* Interactive fireworks trigger */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6 w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={onCelebrate}
            className="moon-glow-button inline-flex items-center justify-center gap-2 rounded-full min-h-[46px] px-7 py-2.5 text-sm font-medium text-[#FFF5EB] cursor-pointer whitespace-nowrap shrink-0 w-full max-w-[240px] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
          >
            <Sparkles className="w-4 h-4 text-[#D6B477]" />
            <span>Light the Sky</span>
          </button>

          <a
            href="#chapter-2026"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-sm text-[#C8B9AE] hover:text-[#FFF5EB] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Begin the Story</span>
            <ChevronDown className="w-4 h-4 text-[#D6B477]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
