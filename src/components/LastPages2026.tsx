import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MemoryChapter } from '../config/newYearConfig';

gsap.registerPlugin(ScrollTrigger);

interface LastPages2026Props {
  memories: MemoryChapter[];
}

export function LastPages2026({ memories }: LastPages2026Props) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.memory-chapter-card');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      const line = el.querySelector<HTMLElement>('.timeline-progress-line');
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el.querySelector('.timeline-track'),
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-2026"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-18 lg:mb-20">
          <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#D6B477] mb-3">
            The Last Pages of 2026
          </p>
          <h2 className="font-bangla text-3xl sm:text-5xl text-[#FFF5EB] font-normal tracking-tight">
            বিদায় ২০২৬...
          </h2>
          <div className="hairline-divider w-24 sm:w-28 mx-auto mt-5 sm:mt-6" aria-hidden="true" />
        </div>

        {/* Cinematic vertical scroll timeline */}
        <div className="timeline-track relative pl-7 md:pl-0">
          {/* Base hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[9px] md:left-1/2 md:-translate-x-1/2 w-px bg-[#FFF5EB]/12"
          />
          {/* Animated champagne gold scrub line */}
          <div
            aria-hidden="true"
            className="timeline-progress-line origin-top absolute top-0 bottom-0 left-[9px] md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-[#D6B477] via-[#D98AAB] to-[#D6B477]"
          />

          <div className="space-y-8 sm:space-y-12 md:space-y-16">
            {memories.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={item.index}
                  className="memory-chapter-card relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-center"
                >
                  {/* Gold diamond timeline marker — precisely centered on line */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[-23.5px] md:left-1/2 md:-translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#090811] border border-[#D6B477] shadow-[0_0_10px_rgba(214,180,119,0.35)]"
                  />

                  <div
                    className={`${
                      isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
                    }`}
                  >
                    <div className="glass-panel rounded-2xl p-5 sm:p-7 lg:p-8 transition-colors duration-300 hover:border-[#D6B477]/35">
                      <p className="text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.16em] text-[#D6B477] tabular-nums mb-2.5 sm:mb-3">
                        {item.index} · {item.season}
                      </p>
                      <h3 className="font-bangla text-lg sm:text-xl lg:text-2xl leading-[1.6] text-[#FFF5EB] font-normal">
                        {item.banglaLine}
                      </h3>
                      <p className="mt-2.5 sm:mt-3 font-display italic text-[15px] sm:text-base lg:text-lg text-[#C8B9AE] leading-relaxed">
                        {item.englishReflection}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
