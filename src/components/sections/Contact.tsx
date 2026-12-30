import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Github, Linkedin, Loader2, Mail, Phone, Send, XCircle } from 'lucide-react';
import { useState } from 'react';
import { DoodleStar, StickyNote, Tape } from '@/components/scrapbook';
import { profile } from '@/data/content';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = { name: '', email: '', subject: '', message: '' };

const inputClasses =
  'w-full rounded-2xl border border-line bg-card px-4 py-3 text-ink placeholder:text-ink-muted/70 outline-none transition-all duration-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25';

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!form.name.trim()) errors.name = 'Please tell me your name.';
  if (!form.email.trim()) errors.email = 'An email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = 'That email address does not look right.';
  if (!form.subject.trim()) errors.subject = 'A short subject helps me reply faster.';
  if (!form.message.trim()) errors.message = 'Please write a message.';
  else if (form.message.trim().length < 10) errors.message = 'A little more detail, please (10+ characters).';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [sentOnce, setSentOnce] = useState(false);
  const reduce = useReducedMotion();

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const mailtoUrl = () => {
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('sending');
    setErrorMessage('');

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setStatus('error');
      setErrorMessage(
        'Your message could not be sent right now. Please try again, or email me directly at ' + profile.email
      );
      return;
    }

    setStatus('success');
    setSentOnce(true);
    setForm(initialForm);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-paper-2 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-brand-orange/10 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="font-hand text-2xl text-brand-pink">say hello</span>
          <h2 className="mt-1 font-grotesk text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Have an idea?{' '}
            <span className="bg-gradient-tri gradient-text">Let's build it.</span>
          </h2>
          <p className="mt-4 max-w-lg text-ink-soft">
            I'm always interested in learning, building interesting things and connecting with people.
            Feel free to reach out!
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <motion.a
              href={`mailto:${profile.email}`}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="flex items-center gap-4 rounded-3xl border border-line bg-card p-5 shadow-paper"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-orange text-white">
                <Mail size={20} />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Email
                </span>
                <span className="block truncate font-semibold text-ink">{profile.email}</span>
              </span>
            </motion.a>

            <motion.a
              href={`tel:${profile.phone}`}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              whileHover={{ y: -4 }}
              className="flex items-center gap-4 rounded-3xl border border-line bg-card p-5 shadow-paper"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-purple text-white">
                <Phone size={20} />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Phone
                </span>
                <span className="block font-semibold text-ink">{profile.phone}</span>
              </span>
            </motion.a>

            <div className="grid grid-cols-2 gap-4">
              <motion.a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.16 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-2 rounded-3xl border border-line bg-card p-5 shadow-paper"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-charcoal text-cream-100 dark:bg-cream-100 dark:text-charcoal">
                  <Github size={20} />
                </span>
                <span className="font-semibold text-ink">GitHub</span>
                <span className="font-mono text-[10px] text-ink-muted">@ruvace66</span>
              </motion.a>
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.24 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-2 rounded-3xl border border-line bg-card p-5 shadow-paper"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-purple text-white">
                  <Linkedin size={20} />
                </span>
                <span className="font-semibold text-ink">LinkedIn</span>
                <span className="font-mono text-[10px] text-ink-muted">rohit-kumar</span>
              </motion.a>
            </div>

            <StickyNote rotation={1.5} className="mt-2 text-center">
              Thanks for scrolling this far — let's make something together!
            </StickyNote>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl border border-line bg-card p-6 shadow-paper-lg md:p-8"
          >
            <Tape className="-top-2.5 left-1/2 -translate-x-1/2" angle={-3} />
            <DoodleStar className="absolute -right-3 -top-4 h-8 w-8" color="#FF7043" />

            {status === 'success' ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                <motion.div
                  initial={reduce ? false : { scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="grid h-20 w-20 place-items-center rounded-full bg-brand-mint/20"
                >
                  <CheckCircle2 size={40} className="text-brand-mint" />
                </motion.div>
                <h3 className="mt-5 font-grotesk text-2xl font-bold text-ink">Message sent!</h3>
                <p className="mt-2 max-w-xs text-ink-soft">
                  Thanks for reaching out — I'll get back to you as soon as I can.
                </p>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setSentOnce(false);
                  }}
                  className="mt-6 rounded-full border-2 border-charcoal/70 px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-brand-yellow/25 dark:border-cream-100/60"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
                      Name <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={inputClasses}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1 text-xs text-brand-orange">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
                      Email <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={inputClasses}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1 text-xs text-brand-orange">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-ink">
                    Subject <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={set('subject')}
                    placeholder="What's this about?"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={inputClasses}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1 text-xs text-brand-orange">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink">
                    Message <span className="text-brand-orange">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    value={form.message}
                    onChange={set('message')}
                    placeholder="Tell me about your idea..."
                    rows={5}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${inputClasses} resize-none`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1 text-xs text-brand-orange">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div className="flex items-start gap-2 rounded-2xl border border-brand-orange/40 bg-brand-orange/10 px-4 py-3 text-sm text-ink">
                    <XCircle size={17} className="mt-0.5 shrink-0 text-brand-orange" />
                    {errorMessage}
                  </div>
                )}

                <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status === 'sending' || sentOnce}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-coral px-7 py-3 font-semibold text-white shadow-paper transition-all duration-200 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                  <a
                    href={mailtoUrl()}
                    className="text-sm font-medium text-ink-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                  >
                    or email me directly instead
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
