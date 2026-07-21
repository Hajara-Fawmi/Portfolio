import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profile, navLinks } from '../data';

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-300 to-accent-600 font-display text-sm font-bold text-white shadow-glow">
                HF
              </span>
              <span className="font-display text-base font-semibold">Hajara Fawmi</span>
            </a>
            <p className="mt-2 text-sm text-soft">UI/UX Designer · Full Stack Developer</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-soft" aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-accent-500">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-9 w-9 place-items-center rounded-xl glass transition-transform hover:scale-105">
              <Mail size={16} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-xl glass transition-transform hover:scale-105">
              <Github size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-xl glass transition-transform hover:scale-105">
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-soft sm:flex-row">
          <p>© {new Date().getFullYear()} Hajara Fawmi. All rights reserved.</p>
          <p>Designed & built with care.</p>
        </div>

        <a
          href="#home"
          aria-label="Back to top"
          className="group mx-auto mt-6 flex w-fit items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-soft transition-colors hover:text-accent-500"
        >
          Back to top
          <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
