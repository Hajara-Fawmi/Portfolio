import { useEffect, useRef, useState } from 'react';
import { skillGroups, softSkills, languages } from '../data';
import { SectionHeading } from './About';

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Skills" title="A toolkit for design & full-stack delivery" sub="From wireframes in Figma to databases in MySQL — here's what I work with day to day." />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((g) => (
            <SkillCard key={g.title} group={g} />
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="reveal glass rounded-3xl p-7 sm:p-8">
            <h3 className="font-display text-lg font-semibold">Soft Skills</h3>
            <p className="mt-1 text-sm text-soft">How I work with people and problems.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-[var(--border)] bg-[var(--glass)] px-3 py-1.5 text-xs font-medium text-soft transition-colors hover:border-accent-400 hover:text-accent-500"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal glass rounded-3xl p-7 sm:p-8">
            <h3 className="font-display text-lg font-semibold">Languages</h3>
            <p className="mt-1 text-sm text-soft">Communication across communities.</p>
            <div className="mt-5 space-y-4">
              {languages.map((l) => (
                <LanguageBar key={l.name} {...l} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ group }: { group: (typeof skillGroups)[number] }) {
  return (
    <div className="reveal glass rounded-3xl p-7 sm:p-8">
      <h3 className="font-display text-lg font-semibold">{group.title}</h3>
      <div className="mt-5 space-y-3.5">
        {group.items.map((s) => (
          <SkillBar key={s.name} name={s.name} level={s.level} />
        ))}
      </div>
    </div>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  const [w, setW] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !done.current) {
          done.current = true;
          requestAnimationFrame(() => setW(level));
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [level]);

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-xs text-soft">{level}%</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600 transition-[width] duration-1000 ease-out"
          style={{ width: `${w}%` }}
        />
      </div>
    </div>
  );
}

function LanguageBar({ name, level, value }: { name: string; level: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-xs text-soft">{level}</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
