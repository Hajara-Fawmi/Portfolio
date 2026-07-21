import { Github, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { profile } from '../data';
import { SectionHeading } from './About';

export default function Contact() {
  const contacts = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: MapPin, label: 'Location', value: profile.location, href: null },
    { icon: Github, label: 'GitHub', value: `github.com/${profile.githubHandle}`, href: profile.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/hajara-fawmi', href: profile.linkedin },
  ];

  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Contact" title="Let's build something together" sub="I'm open to internships, freelance UI/UX work, and full-stack collaborations." />

        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          <div className="reveal lg:col-span-3">
            <div className="glass rounded-3xl p-7 sm:p-9">
              <h3 className="font-display text-lg font-semibold">Send a message</h3>
              <p className="mt-1 text-sm text-soft">I'll get back to you as soon as possible.</p>
              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const data = new FormData(form);
                  const subject = encodeURIComponent(`Portfolio message from ${data.get('name') || 'someone'}`);
                  const body = encodeURIComponent(`${data.get('message') || ''}\n\nFrom: ${data.get('name') || ''} <${data.get('email') || ''}>`);
                  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" type="text" placeholder="Your name" required />
                  <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
                </div>
                <div>
                  <label htmlFor="message" className="text-xs font-medium text-soft">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project or opportunity…"
                    className="mt-1.5 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--glass)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-400 focus:border-accent-400"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-500 to-accent-700 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] active:scale-95"
                >
                  Send message
                  <ArrowUpRight size={16} />
                </button>
              </form>
            </div>
          </div>

          <div className="reveal lg:col-span-2">
            <div className="glass h-full rounded-3xl p-7 sm:p-9">
              <h3 className="font-display text-lg font-semibold">Direct channels</h3>
              <p className="mt-1 text-sm text-soft">Prefer to reach out directly? Use any of these.</p>
              <ul className="mt-5 space-y-3">
                {contacts.map((c) => {
                  const Icon = c.icon;
                  const inner = (
                    <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--glass)] p-4 transition-colors hover:border-accent-400">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-400/20 to-accent-700/20 text-accent-500 dark:text-accent-300">
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-soft">{c.label}</p>
                        <p className="truncate text-sm font-medium">{c.value}</p>
                      </div>
                    </div>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block">
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-medium text-soft">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--glass)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-400 focus:border-accent-400"
      />
    </div>
  );
}
