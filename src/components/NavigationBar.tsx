import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavigationBarProps {
  onOpenPersonalize: () => void;
}

const NAV_LINKS = [
  { href: '#chapter-2026', label: '2026' },
  { href: '#letter', label: 'Letter' },
  { href: '#months', label: '12 Months' },
  { href: '#wishes', label: 'Wishes' },
  { href: '#surprise', label: 'Surprise' },
];

export function NavigationBar({ onOpenPersonalize }: NavigationBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 safe-top-pad transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#090811]/88 backdrop-blur-xl border-b border-[#D6B477]/16'
          : 'bg-gradient-to-b from-[#090811]/78 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 h-14 sm:h-16">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg sm:text-xl lg:text-2xl tracking-wide text-[#FFF5EB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477] rounded"
        >
          A Thousand Feelings
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-[#C8B9AE]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FFF5EB] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#D6B477] after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:text-[#FFF5EB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPersonalize}
            className="hidden md:inline-flex items-center justify-center rounded-full border border-[#D6B477]/42 bg-[#211A3A]/60 px-4 py-1.5 text-xs font-medium text-[#FFF5EB] hover:border-[#D6B477] hover:bg-[#4A1029]/65 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
          >
            Personalize
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#FFF5EB] border border-[#D6B477]/28 bg-[#141024]/75 hover:border-[#D6B477]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            aria-label="Mobile sections"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#0D0A18]/98 backdrop-blur-2xl border-b border-[#D6B477]/20 px-5 pt-2 pb-6 flex flex-col shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] flex items-center justify-between text-[15px] text-[#FFF5EB]/92 hover:text-[#D6B477] transition-colors border-b border-[#FFF5EB]/8"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#D6B477]/60" aria-hidden="true">→</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPersonalize();
              }}
              className="mt-4 w-full min-h-[46px] rounded-full border border-[#D6B477]/50 bg-[#4A1029]/70 px-5 py-2.5 text-sm font-medium text-[#FFF5EB] hover:border-[#D6B477] transition-colors cursor-pointer whitespace-nowrap"
            >
              Personalize Dedication
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
