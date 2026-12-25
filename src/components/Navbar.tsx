import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STUDIO_CONTACT } from '../data/studioData';
import { AnimatedSerpentLogo } from './AnimatedSerpentLogo';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Identity', href: '#identity' },
  { label: 'Tools', href: '#tools' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA]/95 dark:bg-[#0C0C10]/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 sm:gap-6 lg:gap-8 px-3 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark + Animated Serpent Mark */}
        <a
          href="#"
          className="group/brand font-display flex items-center gap-2 text-sm sm:text-lg font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D4EA6] rounded"
        >
          <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-[#6D4EA6]/10 dark:bg-[#B39AE3]/12 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:scale-110 group-hover/brand:bg-[#6D4EA6]/18 dark:group-hover/brand:bg-[#B39AE3]/20">
            <AnimatedSerpentLogo className="h-5 w-5 sm:h-5.5 sm:w-5.5 text-[#6D4EA6] dark:text-[#B39AE3] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:rotate-12" />
          </span>
          <span>{STUDIO_CONTACT.brandName}</span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4E4A5C] dark:text-[#C8C3D6] hover:text-[#121118] dark:hover:text-[#F0EFEA] hover:underline underline-offset-4 decoration-[#6D4EA6] dark:decoration-[#B39AE3] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle & Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Alabaster and Obsidian theme"
            className="inline-flex h-9 sm:h-10 items-center gap-2 rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-2.5 sm:px-3.5 text-xs font-semibold text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] dark:hover:border-[#B39AE3] transition-colors whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#B39AE3]" aria-hidden="true" />
                <span className="hidden sm:inline">Alabaster</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#6D4EA6]" aria-hidden="true" />
                <span className="hidden sm:inline">Obsidian</span>
              </>
            )}
          </button>

          <a
            href="#contact"
            className="inline-flex min-h-[36px] sm:min-h-[40px] items-center justify-center rounded-xl bg-[#6D4EA6] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#5B3F90] transition-colors whitespace-nowrap shrink-0"
          >
            Book a 48h Slot
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] text-[#121118] dark:text-[#F0EFEA] md:hidden hover:bg-[#B39AE3]/10 transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium text-[#121118] dark:text-[#F0EFEA] hover:bg-[#B39AE3]/10 hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
