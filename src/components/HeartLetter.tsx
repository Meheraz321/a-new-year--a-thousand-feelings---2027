import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Feather, RotateCcw } from 'lucide-react';
import { HEART_LETTERS } from '../config/newYearConfig';

interface HeartLetterProps {
  letterText: string;
  specialPersonName: string;
  senderName: string;
  anniversaryDate?: string;
}

export function HeartLetter({
  letterText,
  specialPersonName,
  senderName,
  anniversaryDate,
}: HeartLetterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const letters = useMemo(
    () =>
      HEART_LETTERS.map((item, idx) =>
        idx === 0 ? { ...item, body: letterText } : item
      ),
    [letterText]
  );

  const activeLetter = letters[activeIndex] ?? letters[0];
  const currentBody = activeLetter.body;

  // Trigger gentle writing animation once scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Typewriter progression (respects reduced motion)
  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisibleCount(currentBody.length);
      setIsDone(true);
      return;
    }

    if (visibleCount >= currentBody.length) {
      setIsDone(true);
      return;
    }

    const currentChar = currentBody[visibleCount];
    const delay =
      currentChar === '\n'
        ? 95
        : currentChar === '।' || currentChar === '.' || currentChar === ','
          ? 75
          : 20;

    const timer = window.setTimeout(() => {
      setVisibleCount((c) => Math.min(currentBody.length, c + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [started, visibleCount, currentBody]);

  // Keep personalized first letter updated if already finished
  useEffect(() => {
    if (activeIndex === 0 && isDone) {
      setVisibleCount(letterText.length);
    }
  }, [letterText, activeIndex, isDone]);

  const handleSelectLetter = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setVisibleCount(0);
    setIsDone(false);
    setStarted(true);
  };

  const handlePrev = () => {
    const prev = (activeIndex - 1 + letters.length) % letters.length;
    handleSelectLetter(prev);
  };

  const handleNext = () => {
    const next = (activeIndex + 1) % letters.length;
    handleSelectLetter(next);
  };

  const handleRevealAll = () => {
    setStarted(true);
    setVisibleCount(currentBody.length);
    setIsDone(true);
  };

  const handleReplay = () => {
    setIsDone(false);
    setVisibleCount(0);
    setStarted(true);
  };

  const displayedText = started ? currentBody.slice(0, visibleCount) : '';

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
            Four Letters From the Heart
          </p>
          <h2
            className="font-bangla text-2xl sm:text-4xl text-[#FFF5EB] font-normal leading-snug"
            style={{ textWrap: 'balance' }}
          >
            নতুন বছরের আগে তোমাকে কিছু কথা বলতে চাই...
          </h2>
          <p className="mt-3 text-sm text-[#C8B9AE]/85">
            Choose any envelope below to read the letter kept inside.
          </p>
          <div className="hairline-divider w-24 sm:w-28 mx-auto mt-5 sm:mt-6" aria-hidden="true" />
        </div>

        {/* Clean 4-letter selector grid (2x2 mobile, 4-across tablet+) */}
        <div
          role="tablist"
          aria-label="Select a heartfelt letter"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-6 sm:mb-8"
        >
          {letters.map((letter, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={letter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectLetter(idx)}
                className={`rounded-2xl px-3.5 py-3 text-left transition-all duration-200 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477] ${
                  active
                    ? 'bg-[#4A1029]/65 border-[#D6B477]/55 shadow-[0_10px_26px_rgba(74,16,41,0.3)]'
                    : 'bg-[#120F20]/65 border-[#D6B477]/14 hover:border-[#D6B477]/38 hover:bg-[#1A1430]/75'
                }`}
              >
                <span className="block text-[10px] sm:text-[11px] tracking-[0.16em] text-[#D6B477] tabular-nums mb-1">
                  {letter.number} · {letter.dateLabel}
                </span>
                <span className="block font-bangla text-[13px] sm:text-[14px] text-[#FFF5EB] leading-snug truncate">
                  {letter.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Handwritten letter paper surface */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-10 md:p-14 border border-[#D6B477]/24 shadow-[0_30px_70px_rgba(0,0,0,0.5)]"
          style={{
            background:
              'linear-gradient(165deg, rgba(28, 22, 46, 0.88) 0%, rgba(16, 12, 28, 0.94) 65%, rgba(44, 15, 29, 0.72) 100%)',
          }}
        >
          {/* Letter top metadata */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-4 pb-5 sm:pb-6 mb-6 sm:mb-8 border-b border-[#D6B477]/16">
            <div>
              <p className="font-display text-xl sm:text-2xl text-[#FFF5EB] leading-tight">
                {activeLetter.englishTitle}
              </p>
              <span className="block font-display italic text-sm sm:text-base text-[#D6B477] mt-1">
                For {specialPersonName}
              </span>
            </div>
            <span className="tabular-nums text-[11px] sm:text-xs text-[#C8B9AE]">
              {activeIndex === 0 && anniversaryDate
                ? `Since ${anniversaryDate} · `
                : ''}
              {activeLetter.subtitle}
            </span>
          </div>

          {/* Animated handwritten prose */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLetter.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="relative min-h-[260px] sm:min-h-[340px]"
            >
              <p className="font-bangla text-[15px] sm:text-[17px] md:text-[18px] leading-[1.95] sm:leading-[2.05] text-[#FFF5EB]/92 whitespace-pre-wrap">
                {displayedText}
                {!isDone && started && <span className="quill-cursor" aria-hidden="true" />}
              </p>

              {/* Full text kept accessible for screen readers even mid-animation */}
              {!isDone && <span className="sr-only">{currentBody}</span>}
            </motion.div>
          </AnimatePresence>

          {/* Bottom signature, prev/next, & typing controls */}
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-[#D6B477]/16 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <span className="font-display italic text-base text-[#C8B9AE]/90">
                With endless warmth — {senderName}
              </span>

              <div className="flex items-center gap-2.5">
                {!isDone ? (
                  <button
                    type="button"
                    onClick={handleRevealAll}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D6B477]/45 min-h-[40px] px-4 py-1.5 text-xs font-medium text-[#FFF5EB] hover:border-[#D6B477] hover:bg-[#211A3A]/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Feather className="w-3.5 h-3.5 text-[#D6B477]" />
                    Show Full Letter
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FFF5EB]/20 min-h-[40px] px-4 py-1.5 text-xs text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D6B477]/45 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#D6B477]" />
                    Watch Again
                  </button>
                )}
              </div>
            </div>

            {/* Previous / Next letter navigation */}
            <div className="flex items-center justify-between pt-3 border-t border-[#FFF5EB]/6 text-xs text-[#C8B9AE]">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 min-h-[38px] pr-3 hover:text-[#FFF5EB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4 text-[#D6B477]" />
                <span>Previous Letter</span>
              </button>

              <span className="tabular-nums text-[11px] text-[#C8B9AE]/70">
                {activeLetter.number} / {String(letters.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 min-h-[38px] pl-3 hover:text-[#FFF5EB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Next Letter</span>
                <ChevronRight className="w-4 h-4 text-[#D6B477]" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
