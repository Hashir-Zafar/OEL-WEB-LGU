import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onRegisterClick: () => void;
}

const NAV_ITEMS = [
  { href: '#speakers', label: 'Speakers' },
  { href: '#programme', label: 'Schedule' },
  { href: '#about', label: 'Department' },
  { href: '#venue', label: 'Venue' },
];

export function Header({ onRegisterClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  const handleCta = () => {
    setMobileOpen(false);
    onRegisterClick();
  };

  return (
    <header
      id="top"
      className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-line"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          LGU CS Open Day
        </a>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted hover:text-ink underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCta}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Get Entry Pass
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-line bg-panel text-ink hover:bg-panel-alt transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[2px] bg-accent origin-left transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-line bg-canvas px-6 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2 text-sm font-medium text-ink hover:text-accent transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCta}
              className="mt-2 w-full py-2.5 px-4 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 cursor-pointer text-center"
            >
              Get Entry Pass
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
