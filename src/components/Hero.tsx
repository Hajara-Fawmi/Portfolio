import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Phone, Sparkles, Code2, GraduationCap } from 'lucide-react';
import { profile } from '../data';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60 mask-fade-b" />
        <div className="absolute -top-32 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent-500/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-accent-300/10 blur-[100px]" />
        <div className="absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-accent-700/20 blur-[100px]" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 pt-28 pb-16">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
          {/* Left: text */}
          <div className="max-w-2xl">
            <p className="reveal mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-wide text-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span>
              Available for UI/UX & Full Stack opportunities
            </p>

            <h1 className="reveal font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              <span className="block">Hi, I'm</span>
              <span className="mt-1 block accent-gradient">Hajara Fawmi</span>
            </h1>

            <p className="reveal mt-5 font-display text-lg font-medium text-soft sm:text-xl">
              UI/UX Designer <span className="px-1 text-accent-400">•</span> Full Stack Developer
            </p>

            <p className="reveal mt-5 max-w-xl text-base leading-relaxed text-soft sm:text-lg">
              {profile.tagline}
            </p>

            <div className="reveal mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/Resume.pdf"
                download
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-500 to-accent-700 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
              >
                <Download size={16} className="transition-transform group-hover:translate-y-0.5" />
                Download CV
              </a>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-95"
              >
                View my work
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-95"
              >
                Contact me
              </a>
            </div>

            <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-soft">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-accent-500">
                <Mail size={15} /> {profile.email}
              </a>
              <a href={`tel:${profile.phoneHref}`} className="inline-flex items-center gap-2 transition-colors hover:text-accent-500">
                <Phone size={15} /> {profile.phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} /> Eheliyagoda, Sri Lanka
              </span>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-accent-500">
                <Github size={15} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-accent-500">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Right: avatar + floating badges */}
          <div className="reveal relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none">
            <div className="relative aspect-square w-full max-w-sm">
              {/* Glow ring */}
              <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-accent-400/30 via-accent-600/20 to-transparent blur-2xl" />
              <div className="absolute inset-4 -z-10 rounded-full border border-accent-400/20" />
              <div className="absolute inset-8 -z-10 rounded-full border border-accent-400/10" />

              {/* Avatar card */}
              <div className="glass relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-glass">
                <AvatarArt />
              </div>

              {/* Floating badges */}
              <FloatingBadge className="left-[-8%] top-[14%]" delay="0s" icon={<GraduationCap size={16} />} label="HNDIT Undergraduate" />
              <FloatingBadge className="right-[-10%] top-[30%]" delay="1.2s" icon={<Code2 size={16} />} label="6+ Projects Built" accent />
              <FloatingBadge className="left-[-6%] bottom-[16%]" delay="2.1s" icon={<Sparkles size={16} />} label="AI & Dev Enthusiast" />
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-soft transition-colors hover:text-accent-500 sm:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-current pt-1.5">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}

function FloatingBadge({
  className,
  delay,
  icon,
  label,
  accent,
}: {
  className: string;
  delay: string;
  icon: React.ReactNode;
  label: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`absolute z-20 ${className} animate-float`}
      style={{ animationDelay: delay }}
    >
      <div
        className={`flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold shadow-glass backdrop-blur-md ${
          accent
            ? 'bg-gradient-to-r from-accent-500 to-accent-700 text-white'
            : 'glass'
        }`}
      >
        <span className={accent ? 'text-white' : 'text-accent-500 dark:text-accent-300'}>{icon}</span>
        {label}
      </div>
    </div>
  );
}

function AvatarArt() {
  return (
    <img
      src="/WhatsApp_Image_2026-07-21_at_10.09.22.jpeg"
      alt="3D avatar of Hajara Fawmi with headphones and laptop"
      className="h-full w-full object-cover object-center scale-105"
      draggable={false}
    />
  );
}
