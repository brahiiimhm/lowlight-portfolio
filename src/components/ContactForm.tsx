import { useState, type FormEvent } from 'react';
import type { SiteConfig } from '../config/types';
import { saveLead, validateLead, type LeadInput } from '../lib/leads';

interface ContactFormProps {
  config: SiteConfig;
}

type FieldErrors = Partial<Record<keyof LeadInput, string>>;
type FormState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm({ config }: ContactFormProps) {
  const { form } = config.cta;
  const [values, setValues] = useState<LeadInput>({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<FormState>('idle');
  const [demo, setDemo] = useState(false);

  function update(field: keyof LeadInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateLead(values);
    if (!result.ok) {
      setErrors({ [result.field]: form.validation[result.field] });
      setState('idle');
      return;
    }

    setErrors({});
    setState('submitting');
    try {
      // Honeypot: bots that fill the hidden field get a quiet success, no insert.
      if (honeypot) {
        setDemo(false);
        setState('success');
        return;
      }
      const outcome = await saveLead(values);
      setDemo(outcome.demo);
      setState('success');
    } catch {
      setState('error');
    }
  }

  function reset() {
    setValues({ name: '', email: '', message: '' });
    setErrors({});
    setHoneypot('');
    setDemo(false);
    setState('idle');
  }

  if (state === 'success') {
    return (
      <div className="mt-10 max-w-2xl" role="status" aria-live="polite">
        <h3 className="font-display text-[1.75rem] font-bold leading-[1] tracking-[-0.035em] text-text">
          {form.successTitle}
        </h3>
        <p className="mt-3 text-pretty text-[0.98rem] leading-relaxed text-muted">{form.successBody}</p>
        {demo ? (
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">{form.successDemoNote}</p>
        ) : null}
        <button type="button" onClick={reset} className="btn-secondary mt-6">
          {form.reset}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-10 max-w-2xl">
      <h3 className="font-display text-[1.75rem] font-bold leading-[1] tracking-[-0.035em] text-text">
        {form.title}
      </h3>
      <p className="mt-3 text-pretty text-[0.98rem] leading-relaxed text-muted">{form.intro}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className="field-label">
            {form.nameLabel}
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder={form.namePlaceholder}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'lead-name-error' : undefined}
            className="field"
          />
          {errors.name ? (
            <p id="lead-name-error" role="alert" className="mt-2 text-sm font-medium text-warm">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="lead-email" className="field-label">
            {form.emailLabel}
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder={form.emailPlaceholder}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'lead-email-error' : undefined}
            className="field"
          />
          {errors.email ? (
            <p id="lead-email-error" role="alert" className="mt-2 text-sm font-medium text-warm">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="lead-message" className="field-label">
          {form.messageLabel}
        </label>
        <textarea
          id="lead-message"
          name="message"
          required
          rows={4}
          maxLength={4000}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          placeholder={form.messagePlaceholder}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'lead-message-error' : undefined}
          className="field resize-y"
        />
        {errors.message ? (
          <p id="lead-message-error" role="alert" className="mt-2 text-sm font-medium text-warm">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="lead-company">Company</label>
        <input
          id="lead-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {state === 'error' ? (
        <p role="alert" className="mt-5 text-sm font-medium text-warm">
          {form.errorMessage}
        </p>
      ) : null}

      <button type="submit" disabled={state === 'submitting'} className="btn-primary mt-6 disabled:cursor-wait disabled:opacity-70">
        {state === 'submitting' ? form.submitting : form.submit}
      </button>
    </form>
  );
}
