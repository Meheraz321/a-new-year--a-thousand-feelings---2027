import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { CaptionCategory, POETIC_CAPTIONS } from '../config/newYearConfig';

const CATEGORY_TABS: { id: CaptionCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'love', label: 'Love' },
  { id: 'memories', label: 'Memories' },
  { id: 'hope', label: '2027 Hope' },
];

export function PoeticCaptions() {
  const [activeCategory, setActiveCategory] = useState<CaptionCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleCaptions =
    activeCategory === 'all'
      ? POETIC_CAPTIONS
      : POETIC_CAPTIONS.filter((c) => c.category === activeCategory);

  const handleCopy = async (id: string, bangla: string, english: string) => {
    const text = `${bangla}\n${english}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignore copy failures */
      }
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return (
    <section
      id="captions"
      className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
            Lines From the Heart · Captions
          </p>
          <h2
            className="font-bangla text-2xl sm:text-4xl text-[#FFF5EB] font-normal leading-snug"
            style={{ textWrap: 'balance' }}
          >
            কিছু ছোট লাইন, যেগুলো মন থেকে লেখা...
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#C8B9AE] max-w-xl mx-auto">
            Read slowly, or tap copy on any caption you want to keep or share.
          </p>
          <div className="hairline-divider w-24 sm:w-28 mx-auto mt-5 sm:mt-6" aria-hidden="true" />
        </div>

        {/* Clean segmented category filter */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div
            role="tablist"
            aria-label="Filter captions by mood"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full border border-[#D6B477]/18 bg-[#120F20]/80"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477] ${
                    active
                      ? 'bg-[#4A1029]/90 text-[#FFF5EB] border border-[#D6B477]/45'
                      : 'text-[#C8B9AE] hover:text-[#FFF5EB] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced editorial captions grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {visibleCaptions.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between h-full transition-colors duration-200 hover:border-[#D6B477]/38"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 text-[11px] text-[#C8B9AE]/80">
                      <span className="tracking-[0.14em] text-[#D6B477] tabular-nums">
                        {item.number} · {item.categoryLabel}
                      </span>

                      <button
                        type="button"
                        onClick={() => void handleCopy(item.id, item.bangla, item.english)}
                        aria-label={`Copy caption ${item.number}`}
                        className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-full border border-[#FFF5EB]/14 text-[11px] text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D6B477]/45 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-[#D6B477]" />
                            <span className="text-[#D6B477]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="font-bangla text-[16px] sm:text-[17px] leading-[1.85] text-[#FFF5EB]/95">
                      “{item.bangla}”
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#D6B477]/12">
                    <p className="font-display italic text-[15px] sm:text-base leading-relaxed text-[#C8B9AE]/88">
                      {item.english}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
