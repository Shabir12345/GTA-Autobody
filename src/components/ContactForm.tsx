import React, { useId, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, Loader2, AlertCircle, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, telHref, whatsappHref } from '../data';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const STEPS = [
  { n: 1, label: 'Your details' },
  { n: 2, label: 'The vehicle' },
  { n: 3, label: 'The damage' },
] as const;

export const ContactForm = () => {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', vehicle: '', details: '' });
  const honeypot = useRef<HTMLInputElement>(null);
  const baseId = useId();

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const submit = async () => {
    setStatus('sending');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, company: honeypot.current?.value ?? '' }),
      });

      // Treat anything other than an explicit success as a failure, so the
      // customer is never told their request arrived when it did not.
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.ok) {
        setErrorMessage(
          payload?.error ?? 'Something went wrong sending your request. Please call us instead.'
        );
        setStatus('error');
        return;
      }

      setStatus('sent');
    } catch {
      setErrorMessage(
        'We could not reach our server. Check your connection, or call us and we will take the details.'
      );
      setStatus('error');
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else void submit();
  };

  if (status === 'sent') {
    return (
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-12 text-center">
        <span className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10">
          <CheckCircle2 className="h-10 w-10 text-orange-500" aria-hidden="true" />
        </span>
        <h3 className="mb-4 text-3xl font-bold text-white">Request sent</h3>
        <p className="mx-auto mb-8 max-w-sm text-zinc-300">
          We have your details and will get back to you at{' '}
          <span className="font-medium text-white">{form.phone}</span> during shop hours. If it is
          urgent, call us on{' '}
          <a href={telHref} className="font-medium text-orange-500 hover:underline">
            {BUSINESS_INFO.phone}
          </a>
          .
        </p>
        <p className="mx-auto mb-8 max-w-sm text-sm text-zinc-400">
          Photos of the damage help us estimate accurately — you can send them to us on{' '}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 hover:underline"
          >
            WhatsApp
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: '', phone: '', vehicle: '', details: '' });
            setStep(1);
            setStatus('idle');
          }}
          className="font-mono text-[10px] uppercase tracking-widest text-orange-500 transition-colors hover:text-orange-400"
        >
          Send another request
        </button>
      </div>
    );
  }

  const field =
    'w-full rounded-lg border border-zinc-700 bg-black px-5 py-4 text-sm text-white ' +
    'transition-colors placeholder:text-zinc-600 focus:border-orange-500 focus:outline-none';
  const label = 'block font-mono text-[10px] uppercase tracking-widest text-zinc-400';

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl lg:flex-row-reverse">
      <div className="flex flex-col justify-between border-l border-zinc-800 bg-black/50 p-12 backdrop-blur-xl lg:w-2/5">
        <div>
          <h2 className="mb-6 text-4xl font-semibold leading-tight text-white">
            Get a <br />
            <span className="font-serif italic text-zinc-500">free estimate.</span>
          </h2>
          <p className="mb-12 max-w-sm text-sm font-light text-zinc-300">
            Tell us what happened and we will come back to you with what the repair involves and
            what it costs. No charge, no obligation.
          </p>

          <ol className="space-y-4">
            {STEPS.map((s) => (
              <li key={s.n} className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[10px] transition-colors ${
                    step >= s.n
                      ? 'border-orange-500 bg-orange-500 font-bold text-black'
                      : 'border-zinc-700 text-zinc-500'
                  }`}
                >
                  {s.n}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-widest ${
                    step === s.n ? 'text-white' : 'text-zinc-400'
                  }`}
                >
                  {s.label}
                  {step === s.n && <span className="sr-only"> (current step)</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-20 border-t border-zinc-800 pt-8 text-[10px] leading-relaxed text-zinc-400">
          We use your name, number and description only to respond to this request.
        </p>
      </div>

      <div className="relative min-h-[500px] p-12 lg:w-3/5">
        <form onSubmit={onSubmit} className="flex h-full flex-col justify-between">
          {/* Spam trap: positioned off-screen and hidden from assistive tech. */}
          <input
            ref={honeypot}
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />

          <p aria-live="polite" className="sr-only">
            Step {step} of {STEPS.length}: {STEPS[step - 1]?.label}
          </p>

          {step === 1 && (
            <div className="animate-step-in space-y-8">
              <div className="space-y-2">
                <label htmlFor={`${baseId}-name`} className={label}>
                  Full name
                </label>
                <input
                  id={`${baseId}-name`}
                  required
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={set('name')}
                  className={field}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor={`${baseId}-phone`} className={label}>
                  Phone number
                </label>
                <input
                  id={`${baseId}-phone`}
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="(416) 000-0000"
                  value={form.phone}
                  onChange={set('phone')}
                  className={field}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-step-in space-y-8">
              <div className="space-y-2">
                <label htmlFor={`${baseId}-vehicle`} className={label}>
                  Vehicle year, make and model
                </label>
                <input
                  id={`${baseId}-vehicle`}
                  required
                  type="text"
                  name="vehicle"
                  placeholder="e.g. 2019 Honda CR-V"
                  value={form.vehicle}
                  onChange={set('vehicle')}
                  className={field}
                />
              </div>
              {/*
                The original had a camera tile here that looked like an upload
                control but had no input behind it, so nobody's photos ever went
                anywhere. Photos genuinely help an estimate, so this points at a
                channel that works today rather than a control that does not.
              */}
              <div className="flex items-start gap-4 rounded-lg border border-zinc-800 bg-zinc-950/40 p-6">
                <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" aria-hidden="true" />
                <p className="text-sm font-light leading-relaxed text-zinc-300">
                  Have photos of the damage?{' '}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-orange-500 hover:underline"
                  >
                    Send them on WhatsApp
                  </a>{' '}
                  and we can give you a closer estimate.
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-step-in space-y-8">
              <div className="space-y-2">
                <label htmlFor={`${baseId}-details`} className={label}>
                  What happened?
                </label>
                <textarea
                  id={`${baseId}-details`}
                  required
                  name="details"
                  rows={6}
                  placeholder="Where the damage is, and anything you know about how it happened."
                  value={form.details}
                  onChange={set('details')}
                  className={`${field} resize-none`}
                />
              </div>
            </div>
          )}

          <div className="mt-12">
            {status === 'error' && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
                <p className="text-sm text-red-200">
                  {errorMessage}{' '}
                  <a href={telHref} className="font-medium text-white underline">
                    {BUSINESS_INFO.phone}
                  </a>
                </p>
              </div>
            )}

            <div className="flex gap-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-4 font-bold text-white transition-all hover:bg-zinc-800"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Back to the previous step</span>
                </button>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 py-4 font-bold text-black shadow-xl shadow-orange-500/10 transition-all hover:bg-orange-400 active:scale-[0.99] disabled:opacity-50"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    Sending
                  </>
                ) : (
                  <>
                    {step === 3 ? 'Send my request' : 'Continue'}
                    <ArrowRight
                      className="h-5 w-5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
