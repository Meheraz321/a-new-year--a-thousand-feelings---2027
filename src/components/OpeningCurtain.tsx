import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CountdownState, padTwo } from '../hooks/useDhakaCountdown';

interface OpeningCurtainProps {
  countdown: CountdownState;
  year: number;
  onEnter: () => void;
}

export function OpeningCurtain({ countdown, year, onEnter }: OpeningCurtainProps) {
  return (
    <motion.div
      key="opening-curtain"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto overflow-x-hidden bg-[#090811] px-4 sm:px-6 py-10 text-center min-h-[100dvh]"
    >
      {/* Subtle radial moonlight & burgundy atmospheric depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(214, 180, 119, 0.14) 0%, rgba(33, 26, 58, 0.25) 32%, rgba(9, 8, 17, 0.94) 72%), radial-gradient(circle at 75% 85%, rgba(74, 16, 41, 0.26) 0%, transparent 50%)',
        }}
      />

      {/* Quiet delicate star field unique to opening curtain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 42 }).map((_, i) => {
          const left = ((i * 29 + 11) % 97) + 1;
          const top = ((i * 47 + 7) % 94) + 2;
          const size = i % 5 === 0 ? 2.5 : i % 2 === 0 ? 1.5 : 1;
          return (
            <span
              key={i}
              className="absolute rounded-full bg-[#FFF5EB]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity: 0.25 + (i % 4) * 0.16,
                animation: `softTwinkle ${3.2 + (i % 5) * 0.8}s ease-in-out infinite`,
                animationDelay: `${(i % 7) * 0.45}s`,
              }}
            />
          );
        })}
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center my-auto">
        {/* Minimal date & Dhaka clock metadata (unboxed) */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs md:text-sm tracking-[0.14em] sm:tracking-[0.18em] text-[#D6B477] tabular-nums mb-5 sm:mb-7"
        >
          <span>{countdown.dhakaDateLabel}</span>
          <span className="text-[#FFF5EB]/30" aria-hidden="true">·</span>
          <span>Dhaka {countdown.dhakaClockLabel}</span>
        </motion.p>

        {/* Live countdown digits toward January 1, 2027 */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full mb-7 sm:mb-10"
        >
          {countdown.isNewYear ? (
            <p className="font-display text-[clamp(2rem,8vw,3.5rem)] text-champagne-gradient tracking-tight leading-tight">
              Welcome to {year}
            </p>
          ) : (
            <div
              aria-label={`Countdown to January 1, ${year} in Asia/Dhaka`}
              className="flex items-baseline justify-center gap-2.5 sm:gap-5 md:gap-7 font-display tabular-nums text-[#FFF5EB]"
            >
              {[
                { label: 'Days', value: padTwo(countdown.days) },
                { label: 'Hours', value: padTwo(countdown.hours) },
                { label: 'Minutes', value: padTwo(countdown.minutes) },
                { label: 'Seconds', value: padTwo(countdown.seconds) },
              ].map((unit, idx) => (
                <div key={unit.label} className="flex items-baseline gap-2.5 sm:gap-5 md:gap-7">
                  <div className="flex flex-col items-center min-w-[44px] sm:min-w-[60px]">
                    <span className="text-[clamp(2.1rem,9vw,4rem)] font-normal leading-none tracking-tight text-champagne-gradient">
                      {unit.value}
                    </span>
                    <span className="mt-1.5 sm:mt-2 font-body text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.16em] text-[#C8B9AE]/80">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <span className="text-xl sm:text-3xl md:text-4xl text-[#D6B477]/45 -translate-y-3 sm:-translate-y-4" aria-hidden="true">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <div className="hairline-divider w-28 sm:w-36 mb-6 sm:mb-8 opacity-75" aria-hidden="true" />

        {/* Lead English poetic line */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="font-display italic text-[clamp(1.6rem,5.5vw,2.5rem)] leading-tight text-[#FFF5EB] font-normal tracking-wide mb-4 sm:mb-6"
          style={{ textWrap: 'balance' }}
        >
          One More Beautiful Beginning...
        </motion.h1>

        {/* Bangla emotional opening lines */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="font-bangla text-[15px] sm:text-lg leading-[1.9] sm:leading-[1.95] text-[#FFF5EB]/85 max-w-md mb-8 sm:mb-10"
        >
          আরেকটি বছর শেষের পথে...
          <br />
          কিন্তু তোমাকে নিয়ে কিছু অনুভূতি
          <br />
          আজও ঠিক প্রথম দিনের মতোই সুন্দর।
        </motion.p>

        {/* Glowing Enter Button */}
        <motion.button
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.25 }}
          className="moon-glow-button group inline-flex items-center justify-center gap-3 rounded-full min-h-[48px] px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[#FFF5EB] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090811] whitespace-nowrap shrink-0"
        >
          <span>Enter Our Little World ❤️</span>
          <ArrowRight className="w-4 h-4 text-[#D6B477] transition-transform duration-200 group-hover:translate-x-1" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-4 sm:mt-5 text-[11px] sm:text-xs text-[#C8B9AE]/65"
        >
          Soft background music begins gently when you enter
        </motion.p>
      </div>
    </motion.div>
  );
}
