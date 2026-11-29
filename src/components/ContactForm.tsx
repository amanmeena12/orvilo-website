import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { siteContent } from '../data/siteContent';
import { playSpatialClick } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon } from './Icons';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

declare global {
  interface Window {
    __ORVILO_CONTACT_ENDPOINT?: string;
  }
}

export const ContactForm: React.FC = () => {
  const { search } = useLocation();
  const { soundEnabled } = useTheme();
  const params = new URLSearchParams(search);
  const initialSubject = params.get('subject');
  const initialMessage = params.get('message');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(
    initialSubject && siteContent.contactSubjects.includes(initialSubject)
      ? initialSubject
      : siteContent.contactSubjects[0]
  );
  const [message, setMessage] = useState(initialMessage || '');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'notice' | 'error';
    text: string;
    mailtoHref?: string;
  } | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(search);
    const s = p.get('subject');
    const m = p.get('message');
    if (s && siteContent.contactSubjects.includes(s)) setSubject(s);
    if (m) setMessage(m);
  }, [search]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim() || name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const sub = encodeURIComponent(`[ORVILO Inquiry] ${subject} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nSubject: ${subject}\n\n${message.trim()}`
    );
    return `mailto:${siteContent.brand.officialEmail}?subject=${sub}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    playSpatialClick(soundEnabled, 660);

    const endpoint =
      window.__ORVILO_CONTACT_ENDPOINT ||
      (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ||
      '';

    if (!endpoint) {
      setStatusMessage({
        kind: 'notice',
        text: `The form isn't connected yet. Please email us at ${siteContent.brand.officialEmail}.`,
        mailtoHref: buildMailtoHref(),
      });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), subject, message: message.trim(), website: honeypot }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatusMessage({
        kind: 'success',
        text: 'Message sent. Thank you — the ORVILO team will respond via email.',
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatusMessage({
        kind: 'error',
        text: `Could not send through the form endpoint right now. Please email ${siteContent.brand.officialEmail} directly.`,
        mailtoHref: buildMailtoHref(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="os-panel"
      style={{
        padding: 'clamp(1.4rem, 3vw, 2.25rem)',
        backgroundColor: 'var(--surface)',
        border: '1px solid var(--line-strong)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.15rem',
      }}
    >
      <div className="hud-label" style={{ color: 'var(--accent-text)' }}>
        [TRANSMIT] // DIRECT STUDIO ENQUIRY
      </div>

      {/* Honeypot */}
      <div style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }} aria-hidden="true">
        <label htmlFor="os-hp">Leave empty</label>
        <input id="os-hp" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="os-field">
        <input
          id="contact-name"
          name="name"
          type="text"
          placeholder=" "
          required
          aria-invalid={Boolean(errors.name)}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
          className="os-field__input"
        />
        <label htmlFor="contact-name" className="os-field__label">
          Name *
        </label>
        {errors.name && (
          <p role="alert" className="os-field__error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="os-field">
        <input
          id="contact-email"
          name="email"
          type="email"
          placeholder=" "
          required
          aria-invalid={Boolean(errors.email)}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
          }}
          className="os-field__input"
        />
        <label htmlFor="contact-email" className="os-field__label">
          Email *
        </label>
        {errors.email && (
          <p role="alert" className="os-field__error">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-subject" className="hud-label" style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--muted)' }}>
          Subject *
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="os-field__select"
        >
          {siteContent.contactSubjects.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="os-field">
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder=" "
          required
          aria-invalid={Boolean(errors.message)}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
          }}
          className="os-field__input os-field__textarea"
        />
        <label htmlFor="contact-message" className="os-field__label">
          Message *
        </label>
        {errors.message && (
          <p role="alert" className="os-field__error">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        data-cursor="OPEN"
        className="os-btn os-btn--primary"
        style={{ alignSelf: 'flex-start' }}
      >
        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
        <span className="os-btn__arrow">
          <ArrowRightIcon size={13} />
        </span>
      </button>

      <div aria-live="polite">
        {statusMessage && (
          <div
            style={{
              padding: '1rem',
              borderRadius: 'var(--radius)',
              backgroundColor: 'var(--surface-2)',
              border: `1px solid ${statusMessage.kind === 'success' ? 'var(--status-live)' : 'var(--accent)'}`,
            }}
          >
            <p style={{ margin: 0, fontWeight: 500 }}>{statusMessage.text}</p>
            {statusMessage.mailtoHref && (
              <a
                href={statusMessage.mailtoHref}
                className="os-btn os-btn--outline os-btn--compact"
                style={{ marginTop: '0.75rem' }}
              >
                <span>Open prefilled mailto</span>
                <span className="os-btn__arrow">
                  <ArrowRightIcon size={12} />
                </span>
              </a>
            )}
          </div>
        )}
      </div>

      <style>{`
        .os-field {
          position: relative;
        }
        .os-field__input,
        .os-field__select {
          width: 100%;
          padding: 1.45rem 0.95rem 0.6rem;
          border-radius: var(--radius);
          border: 1px solid var(--line-strong);
          background-color: var(--bg);
          color: var(--ink);
          font-size: 0.98rem;
        }
        .os-field__select {
          padding: 0.85rem 0.95rem;
        }
        .os-field__textarea {
          resize: vertical;
          min-height: 128px;
        }
        .os-field__label {
          position: absolute;
          left: 0.95rem;
          top: 1.05rem;
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--muted);
          pointer-events: none;
          transition: transform 0.2s ease, font-size 0.2s ease, color 0.2s ease;
        }
        .os-field__input:focus + .os-field__label,
        .os-field__input:not(:placeholder-shown) + .os-field__label {
          transform: translateY(-0.68rem);
          font-size: 10px;
          color: var(--accent-text);
        }
        .os-field__error {
          margin: 0.35rem 0 0;
          color: var(--accent-2);
          font-size: 0.85rem;
          font-weight: 500;
        }
      `}</style>
    </form>
  );
};
