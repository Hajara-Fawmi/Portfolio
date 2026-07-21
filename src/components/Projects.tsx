import { Database, Globe, ShoppingCart, Smartphone, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data';
import { SectionHeading } from './About';

const iconMap = {
  smartphone: Smartphone,
  'shopping-cart': ShoppingCart,
  database: Database,
  globe: Globe,
} as const;

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Projects" title="Things I've designed & built" sub="Coursework and personal projects spanning mobile, full-stack, and database work." />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((p) => {
            const Icon = iconMap[p.icon];
            return (
              <article
                key={p.name}
                className="reveal group relative overflow-hidden rounded-3xl glass p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-8"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />

                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent-400/20 to-accent-700/20 text-accent-500 dark:text-accent-300">
                    <Icon size={22} />
                  </div>
                  <div className="flex gap-2">
                    {p.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${l.label} for ${p.name}`}
                        className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border)] text-soft transition-colors hover:border-accent-400 hover:text-accent-500"
                      >
                        {l.label === 'GitHub' ? <Github size={16} /> : <ExternalLink size={16} />}
                      </a>
                    ))}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-accent-500 dark:text-accent-300">{p.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-soft">{p.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-[var(--border)] bg-[var(--glass)] px-2.5 py-1 text-[11px] font-medium text-soft"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
