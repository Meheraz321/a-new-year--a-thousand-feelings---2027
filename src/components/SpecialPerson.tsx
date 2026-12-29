import { motion } from 'framer-motion';
import { PenLine } from 'lucide-react';
import { HeartSculpture3D } from './HeartSculpture3D';

interface SpecialPersonProps {
  specialPersonName: string;
  nickname: string;
  onOpenPersonalize: () => void;
}

export function SpecialPerson({
  specialPersonName,
  nickname,
  onOpenPersonalize,
}: SpecialPersonProps) {
  return (
    <section
      id="special-person"
      className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Three.js composite sculpted heart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative max-w-md sm:max-w-lg lg:max-w-none w-full mx-auto"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-6 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(217, 138, 171, 0.16) 0%, rgba(74, 16, 41, 0.14) 38%, transparent 70%)',
            }}
          />
          <HeartSculpture3D />
          <p className="text-center text-[11px] sm:text-xs text-[#C8B9AE]/70 -mt-1">
            Touch or move gently over the sculpture to turn the starlight
          </p>
        </motion.div>

        {/* Dedicated emotional copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 text-center lg:text-left"
        >
          <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
            The Most Special Person
          </p>
          <h2
            className="font-bangla text-2xl sm:text-4xl text-[#FFF5EB] font-normal leading-snug mb-5 sm:mb-6"
            style={{ textWrap: 'balance' }}
          >
            এই নতুন বছরের গল্পে একজন বিশেষ মানুষ...
          </h2>

          {/* Dedication name display */}
          <div className="mb-7 sm:mb-8 pb-5 sm:pb-6 border-b border-[#D6B477]/20">
            <p className="font-display text-3xl sm:text-5xl text-champagne-gradient leading-tight break-words">
              {specialPersonName}
            </p>
            <p className="mt-1.5 font-display italic text-lg sm:text-xl text-[#D98AAB]">
              “{nickname}”
            </p>
          </div>

          <div className="space-y-3.5 sm:space-y-4 font-bangla text-[15px] sm:text-lg leading-[1.9] sm:leading-[1.95] text-[#FFF5EB]/88 max-w-xl mx-auto lg:mx-0">
            <p>
              সব মানুষের জীবনে কিছু মানুষ থাকে, যাদের উপস্থিতি আলাদা করে অনুভব করা যায়।
            </p>
            <p>
              তাদের সঙ্গে প্রতিটি কথা বিশেষ হয় না, প্রতিটি মুহূর্তও হয়তো অসাধারণ হয় না।
            </p>
            <p>
              কিন্তু তাদের কথা মনে পড়লেই মনটা একটু অন্যরকম হয়ে যায়।
            </p>
            <p className="text-[#D6B477]">তুমি আমার কাছে ঠিক তেমনই একজন।</p>
          </div>

          <button
            type="button"
            onClick={onOpenPersonalize}
            className="mt-7 sm:mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-[#D6B477]/38 bg-[#211A3A]/50 min-h-[44px] px-6 py-2.5 text-xs font-medium text-[#FFF5EB] hover:border-[#D6B477] hover:bg-[#4A1029]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PenLine className="w-3.5 h-3.5 text-[#D6B477]" />
            Edit Name &amp; Dedication
          </button>
        </motion.div>
      </div>
    </section>
  );
}
