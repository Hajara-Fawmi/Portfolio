import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data';

type Props = { theme: 'light' | 'dark'; onToggleTheme: () => void };

export default function Navbar({ theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => Boolean(s));
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 ${
          scrolled ? 'glass shadow-glass' : 'bg-transparent'
        }`}
        style={{ marginLeft: 'max(1rem, calc((100vw - 72rem) / 2))', marginRight: 'max(1rem, calc((100vw - 72rem) / 2))' }}
      >
        <a href="#home" onClick={close} className="group flex items-center gap-2.5" aria-label="Hajara Fawmi home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-300 to-accent-600 font-display text-sm font-bold text-white shadow-glow transition-transform group-hover:scale-105">
            HF
          </span>
          <span className="font-display text-sm font-semibold tracking-tight sm:text-base">
            Hajara Fawmi
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active === l.href ? 'text-accent-500 dark:text-accent-300' : 'text-soft hover:text-ink-900 dark:hover:text-white'
                }`}
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent-400 to-accent-600" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="relative grid h-9 w-9 place-items-center rounded-xl glass transition-transform hover:scale-105 active:scale-95"
          >
            <ThemeIcon theme={theme} />
          </button>
          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-xl bg-gradient-to-r from-accent-500 to-accent-700 px-4 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95 sm:block"
          >
            Get in touch
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-xl glass md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`mx-4 overflow-hidden rounded-2xl transition-all duration-300 md:hidden ${
          open ? 'mt-2 max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="glass flex flex-col gap-1 rounded-2xl p-3">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={close}
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-soft hover:bg-accent-500/10 hover:text-accent-500"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${profile.email}`}
              onClick={close}
              className="mt-1 block rounded-lg bg-gradient-to-r from-accent-500 to-accent-700 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get in touch
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

function ThemeIcon({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div className="relative h-5 w-5">
      <span
        className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
          theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
      <span
        className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
          theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>
    </div>
  );
}
