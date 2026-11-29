import React, { useState } from 'react';
import { siteContent } from '../data/siteContent';
import { playSpatialClick } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon, CheckIcon, CopyIcon, MotionIcon, VolumeIcon } from './Icons';
import { LogoPlate } from './LogoPlate';
import { StatusPill } from './StatusPill';

interface FooterProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { soundEnabled, setSoundEnabled, reduceMotion, setReduceMotion, debugFps, setDebugFps } = useTheme();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyOfficial = async () => {
    playSpatialClick(soundEnabled, 620);
    try {
      await navigator.clipboard.writeText(siteContent.brand.officialEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${siteContent.brand.officialEmail}`;
    }
  };

  return (
    <footer
      className="surface-1 spatial-layer"
      style={{
        paddingTop: 'clamp(3.5rem, 6vw, 5rem)',
        paddingBottom: '2.5rem',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '2rem',
            paddingBottom: '2.75rem',
            borderBottom: '1px solid var(--line)',
          }}
        >
          {/* Products with live status pills */}
          <div>
            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.85rem' }}>
              [01] PRODUCTS
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {siteContent.products.map((p) => (
                <li key={p.id}>
                  <a
                    href={`/products/${p.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/products/${p.slug}`, e.currentTarget);
                    }}
                    data-cursor="OPEN"
                    style={{ display: 'inline-block', fontWeight: 500, marginBottom: '0.28rem' }}
                  >
                    {p.name}
                  </a>
                  <div>
                    <StatusPill status={p.status} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.85rem' }}>
              [02] SERVICES
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {siteContent.services.flatMap((o) =>
                o.services.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`/contact?subject=${encodeURIComponent(s.contactSubject)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/contact?subject=${encodeURIComponent(s.contactSubject)}`, e.currentTarget);
                      }}
                      data-cursor="OPEN"
                      style={{ color: 'var(--muted)', fontSize: '0.92rem' }}
                    >
                      {s.title}
                    </a>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.85rem' }}>
              [03] COMPANY
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <LogoPlate src="/assets/logos/orvilo-mark.png" alt="ORVILO emblem" wordmark="ORVILO" height={24} compact />
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.92rem', color: 'var(--muted)' }}>
                {siteContent.brand.founder.name} · {siteContent.brand.founder.role}
              </p>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--muted)' }}>{siteContent.brand.location}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', marginTop: '0.3rem' }}>
                <a href={`mailto:${siteContent.brand.officialEmail}`} className="hud-label" style={{ color: 'var(--ink)' }}>
                  {siteContent.brand.officialEmail}
                </a>
                <button
                  type="button"
                  onClick={copyOfficial}
                  data-cursor="COPY"
                  className="os-btn os-btn--outline os-btn--compact"
                  style={{ minHeight: 28, padding: '0 0.55rem', fontSize: '10.5px' }}
                >
                  {copiedEmail ? <CheckIcon size={11} /> : <CopyIcon size={11} />}
                  <span>{copiedEmail ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.35rem' }}>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about', e.currentTarget);
                  }}
                  className="hud-label"
                  style={{ color: 'var(--accent-text)' }}
                >
                  About
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact', e.currentTarget);
                  }}
                  className="hud-label"
                  style={{ color: 'var(--accent-text)' }}
                >
                  Contact
                </a>
              </div>
            </div>
          </div>

          {/* Legal & Spatial OS Controls (Sound off by default, Reduce motion, Debug FPS) */}
          <div>
            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.85rem' }}>
              [04] LEGAL &amp; PREFERENCES
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy', e.currentTarget);
                  }}
                  className="hud-label"
                  style={{ color: 'var(--muted)' }}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/terms', e.currentTarget);
                  }}
                  className="hud-label"
                  style={{ color: 'var(--muted)' }}
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', alignItems: 'flex-start' }}>
              <button
                type="button"
                aria-pressed={soundEnabled}
                onClick={() => setSoundEnabled(!soundEnabled)}
                data-cursor="VIEW"
                className="os-btn os-btn--outline os-btn--compact"
              >
                <VolumeIcon muted={!soundEnabled} size={12} />
                <span>Sound: {soundEnabled ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                aria-pressed={reduceMotion}
                onClick={() => setReduceMotion(!reduceMotion)}
                data-cursor="VIEW"
                className="os-btn os-btn--outline os-btn--compact"
              >
                <MotionIcon size={12} />
                <span>Reduce motion: {reduceMotion ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                aria-pressed={debugFps}
                onClick={() => setDebugFps(!debugFps)}
                data-cursor="VIEW"
                className="os-btn os-btn--outline os-btn--compact"
              >
                <span>Debug FPS: {debugFps ? 'Shown' : 'Hidden'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Top Return */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            paddingBlock: '1.25rem',
          }}
        >
          <span className="hud-label" style={{ color: 'var(--muted)' }}>
            © 2026 ORVILO · {siteContent.brand.positioning}
          </span>
          <span className="hud-label" style={{ color: 'var(--muted)' }}>
            {siteContent.brand.statement}
          </span>
          <button
            type="button"
            onClick={() => {
              playSpatialClick(soundEnabled, 700);
              window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
            }}
            data-cursor="OPEN"
            className="os-btn os-btn--outline os-btn--compact"
          >
            <span>Return to top</span>
            <span className="os-btn__arrow" style={{ transform: 'rotate(-90deg)' }}>
              <ArrowRightIcon size={12} />
            </span>
          </button>
        </div>

        {/* Cropped Oversized Architectural ORVILO Wordmark */}
        <div
          aria-hidden="true"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(4.4rem, 17.5vw, 15.5rem)',
            lineHeight: 0.78,
            letterSpacing: '-0.04em',
            textAlign: 'center',
            color: 'var(--ink)',
            opacity: 0.14,
            marginBottom: '-2.2rem',
            userSelect: 'none',
          }}
        >
          ORVILO
        </div>
      </div>
    </footer>
  );
};
