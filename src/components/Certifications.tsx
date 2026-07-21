import { Award, BadgeCheck } from 'lucide-react';
import { certifications } from '../data';
import { SectionHeading } from './About';

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Certifications" title="Continuous learning" sub="Credentials and coursework that sharpen my craft." />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {certifications.map((c) => (
            <article key={c.title} className="reveal glass rounded-3xl p-7 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent-400/20 to-accent-700/20 text-accent-500 dark:text-accent-300">
                  <Award size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-sm font-medium text-accent-500 dark:text-accent-300">{c.issuer}</p>
                  <span
                    className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      c.status === 'Completed'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-300'
                    }`}
                  >
                    <BadgeCheck size={12} /> {c.status}
                  </span>
                  {c.description && <p className="mt-3 text-sm leading-relaxed text-soft">{c.description}</p>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
