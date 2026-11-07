'use client';

import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle, Loader2, Send } from 'lucide-react';

type SubmissionState =
  | { status: 'idle' | 'submitting' }
  | { status: 'sent'; notificationSent: boolean }
  | { status: 'error'; message: string };

export default function ContactForm() {
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.get('fullName'),
          email: values.get('email'),
          phone: values.get('phone'),
          preferredContact: values.get('preferredContact'),
          message: values.get('message'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'We could not send your message. Please try again.');
      }

      form.reset();
      setSubmission({
        status: 'sent',
        notificationSent: result.notificationSent === true,
      });
    } catch (error) {
      setSubmission({
        status: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'We could not send your message. Please try again.',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submission.status === 'sent' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <p>
            {submission.notificationSent
              ? 'Your message has been received. Our team will be in touch.'
              : 'Your message has been saved, but our email notification is delayed. Please call or WhatsApp +254100382352 if you need a quick reply.'}
          </p>
        </div>
      )}

      {submission.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{submission.message}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-800">
          Your name
          <input
            name="fullName"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-950 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-800">
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-950 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-800">
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={9}
            maxLength={32}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 px-3 text-sm font-normal text-slate-950 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-800">
          Preferred reply
          <select
            name="preferredContact"
            defaultValue="WHATSAPP"
            className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal text-slate-950 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
          >
            <option value="WHATSAPP">WhatsApp</option>
            <option value="PHONE">Phone call</option>
            <option value="EMAIL">Email</option>
          </select>
        </label>
      </div>

      <label className="block text-sm font-semibold text-slate-800">
        Message
        <textarea
          name="message"
          required
          minLength={5}
          maxLength={3000}
          rows={5}
          className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal text-slate-950 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
        />
      </label>

      <button
        type="submit"
        disabled={submission.status === 'submitting'}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 text-sm font-bold text-white hover:bg-brand-darkest disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {submission.status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending message
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send message
          </>
        )}
      </button>
    </form>
  );
}
