import { motion } from 'framer-motion';
import { WISHES_2027 } from '../config/newYearConfig';

export function Wishes2027() {
  return (
    <section id="wishes" className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-18">
          <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
            2027 · My Wishes for You
          </p>
          <h2
            className="font-bangla text-2xl sm:text-4xl text-[#FFF5EB] font-normal leading-snug"
            style={{ textWrap: 'balance' }}
          >
            নতুন বছরে তোমার জন্য আমার কিছু চাওয়া...
          </h2>
          <div className="hairline-divider w-24 sm:w-28 mx-auto mt-5 sm:mt-6" aria-hidden="true" />
        </div>

        {/* Staggered editorial list grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          {WISHES_2027.map((wish, idx) => (
            <motion.div
              key={wish.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: (idx % 2) * 0.08 + Math.floor(idx / 2) * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-panel rounded-2xl p-5 sm:p-7 h-full flex items-start gap-4 sm:gap-5 transition-colors duration-200 hover:border-[#D6B477]/38"
            >
              <span className="font-display text-2xl sm:text-4xl leading-none text-[#D6B477]/80 tabular-nums shrink-0 mt-0.5 min-w-[2.2rem] sm:min-w-[2.8rem]">
                {wish.number}.
              </span>
              <div className="min-w-0">
                <h3 className="font-bangla text-[16px] sm:text-xl leading-[1.6] text-[#FFF5EB] font-normal">
                  {wish.banglaWish}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-sm text-[#C8B9AE]/85 leading-relaxed">
                  {wish.englishNote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
