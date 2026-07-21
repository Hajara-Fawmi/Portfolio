import { Sparkles } from 'lucide-react';
import { profile, interests } from '../data';

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="About" title="Designing with empathy, building with intent" />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="reveal lg:col-span-3">
            <div className="glass rounded-3xl p-7 sm:p-9">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent-500/10 px-3 py-1 text-xs font-semibold text-accent-600 dark:text-accent-300">
                <Sparkles size={14} /> Professional Summary
              </div>
              <p className="text-base leading-relaxed text-soft sm:text-lg">{profile.summary}</p>

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat label="Discipline" value="UI/UX + Full Stack" />
                <Stat label="Diploma" value="HNDIT" />
                <Stat label="Projects" value="4+" />
                <Stat label="Languages" value="3" />
              </div>
            </div>
          </div>

          <div className="reveal lg:col-span-2">
            <div className="glass h-full rounded-3xl p-7 sm:p-9">
              <h3 className="font-display text-lg font-semibold">Interests</h3>
              <p className="mt-1 text-sm text-soft">What excites me and where I'm growing.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <li
                    key={i}
                    className="rounded-full border border-[var(--border)] bg-[var(--glass)] px-3 py-1.5 text-xs font-medium text-soft transition-colors hover:border-accent-400 hover:text-accent-500"
                  >
                    {i}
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--glass)] p-4">
      <p className="text-[11px] uppercase tracking-wider text-soft">{label}</p>
      <p className="mt-1 font-display text-sm font-semibold">{value}</p>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="reveal max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-500 dark:text-accent-300">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.6rem]">
        {title}
      </h2>
      {sub && <p className="mt-3 text-base text-soft">{sub}</p>}
    </div>
  );
}
