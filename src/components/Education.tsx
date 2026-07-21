import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { education, workshops } from '../data';
import { SectionHeading } from './About';

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Education" title="Academic foundation" sub="Where I'm studying and where I've been." />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="reveal space-y-5">
            {education.map((e) => (
              <article key={e.institution} className="glass rounded-3xl p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent-400/20 to-accent-700/20 text-accent-500 dark:text-accent-300">
                    <GraduationCap size={20} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold leading-snug">{e.institution}</h3>
                    <p className="mt-1 text-sm font-medium text-accent-500 dark:text-accent-300">{e.award}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-soft">
                      <Calendar size={13} /> {e.period}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal">
            <div className="glass h-full rounded-3xl p-7 sm:p-8">
              <h3 className="font-display text-lg font-semibold">Workshops & Field Visit</h3>
              <p className="mt-1 text-sm text-soft">Real-world exposure to the software industry.</p>
              <ul className="mt-5 space-y-3">
                {workshops.map((w) => (
                  <li key={w.title} className="rounded-2xl border border-[var(--border)] bg-[var(--glass)] p-4">
                    <p className="font-medium">{w.title}</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-soft">
                      <MapPin size={13} /> {w.org}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
