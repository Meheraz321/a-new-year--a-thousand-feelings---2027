import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MonthFeeling, TWELVE_MONTH_FEELINGS } from '../config/newYearConfig';

export function TwelveMonths() {
  const [activeMonth, setActiveMonth] = useState<MonthFeeling | null>(null);

  useEffect(() => {
    if (!activeMonth) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMonth(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMonth]);

  return (
    <section id="months" className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-18">
          <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
            Twelve Months · Twelve Feelings
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl text-[#FFF5EB] font-normal tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            A Year Written One Feeling at a Time
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#C8B9AE] max-w-xl mx-auto">
            Select any month to open the quiet note saved for that chapter of 2027.
          </p>
          <div className="hairline-divider w-24 sm:w-28 mx-auto mt-5 sm:mt-6" aria-hidden="true" />
        </div>

        {/* 12 interactive glass cards — balanced 2-col mobile, 3-col lg, 4-col xl */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 items-stretch">
          {TWELVE_MONTH_FEELINGS.map((item, idx) => (
            <motion.button
              key={item.month}
              type="button"
              onClick={() => setActiveMonth(item)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, delay: (idx % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-panel flex flex-col justify-between h-full text-left rounded-2xl p-4 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#D6B477]/50 hover:shadow-[0_18px_40px_rgba(74,16,41,0.28)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3 sm:mb-4">
                  <span className="font-display text-lg sm:text-xl text-[#FFF5EB] group-hover:text-[#D6B477] transition-colors truncate">
                    {item.month}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#D6B477]/75 tabular-nums shrink-0">{item.number}</span>
                </div>

                <h3 className="font-bangla text-[15px] sm:text-lg text-[#FFF5EB]/95 leading-snug mb-1 sm:mb-1.5">
                  {item.banglaTitle}
                </h3>

                <p className="text-[11px] sm:text-xs text-[#C8B9AE]/80 group-hover:text-[#FFF5EB]/85 transition-colors leading-snug">
                  {item.englishSubtitle}
                </p>
              </div>

              <p className="mt-4 sm:mt-5 text-[11px] tracking-[0.12em] text-[#D98AAB]/90 group-hover:text-[#D6B477] transition-colors">
                Open note →
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Emotional month reveal modal */}
      <AnimatePresence>
        {activeMonth && (
          <motion.div
            key="month-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveMonth(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#05040A]/82 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              key={activeMonth.month}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="month-modal-title"
              className="relative w-full max-w-lg max-h-[88dvh] overflow-y-auto rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-[#D6B477]/35 shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
              style={{
                background:
                  'linear-gradient(155deg, rgba(33, 26, 58, 0.96) 0%, rgba(16, 12, 28, 0.98) 65%, rgba(74, 16, 41, 0.85) 100%)',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveMonth(null)}
                aria-label="Close month note"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FFF5EB]/18 text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D6B477]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-[11px] sm:text-xs tracking-[0.18em] text-[#D6B477] tabular-nums mb-2 pr-12">
                {activeMonth.number} · {activeMonth.month} 2027
              </p>

              <h3
                id="month-modal-title"
                className="font-bangla text-2xl sm:text-3xl text-[#FFF5EB] font-normal mb-5 sm:mb-6 pr-10"
              >
                {activeMonth.banglaTitle}
              </h3>

              <p className="font-bangla text-[15px] sm:text-lg leading-[1.95] text-[#FFF5EB]/90 mb-6 sm:mb-7">
                {activeMonth.message}
              </p>

              <div className="hairline-divider w-full mb-4 sm:mb-5" aria-hidden="true" />

              <p className="font-display italic text-base sm:text-lg text-[#D98AAB]">
                “{activeMonth.closingLine}”
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
