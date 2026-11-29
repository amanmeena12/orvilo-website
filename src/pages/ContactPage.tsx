import React, { useState } from 'react';
import { siteContent } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { playSpatialClick } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { CheckIcon, CopyIcon } from '../components/Icons';
import { ContactForm } from '../components/ContactForm';
import { DecodeText } from '../components/DecodeText';
import { SmartRouter } from '../components/SmartRouter';

interface ContactPageProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  usePageMeta({
    title: 'Contact ORVILO — Let’s build what’s next',
    description: `Contact ORVILO (${siteContent.brand.officialEmail}) or founder ${siteContent.brand.founder.name} in ${siteContent.brand.location}.`,
    path: '/contact',
  });

  const { soundEnabled } = useTheme();
  const [copiedKey, setCopiedKey] = useState<'official' | 'owner' | null>(null);

  const copyAddr = async (addr: string, key: 'official' | 'owner') => {
    playSpatialClick(soundEnabled, 660);
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      window.location.href = `mailto:${addr}`;
    }
  };

  return (
    <div className="spatial-layer">
      <section
        className="surface-translucent section-pad"
        style={{
          paddingTop: 'clamp(7.5rem, 14vh, 10rem)',
        }}
      >
        <div className="container">
          <div style={{ marginBottom: '2.25rem' }}>
            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.6rem' }}>
              <DecodeText text="[CONTACT] // STUDIO COMMUNICATIONS" />
            </div>
            <h1 className="h1-title">Direct line to ORVILO.</h1>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '2rem',
              alignItems: 'start',
            }}
          >
            {/* Left: Confirmed Emails, Founder, Bangalore Abstract Map, Smart Router */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="os-panel" style={{ padding: '1.6rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <div className="hud-label" style={{ color: 'var(--muted)' }}>
                    LOCATION
                  </div>
                  <p style={{ margin: '0.25rem 0 0', fontWeight: 500 }}>{siteContent.brand.location}</p>
                </div>

                <div>
                  <div className="hud-label" style={{ color: 'var(--muted)' }}>
                    OFFICIAL EMAIL (GENERAL INQUIRIES)
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginTop: '0.3rem' }}>
                    <a href={`mailto:${siteContent.brand.officialEmail}`} style={{ fontWeight: 600 }}>
                      {siteContent.brand.officialEmail}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyAddr(siteContent.brand.officialEmail, 'official')}
                      data-cursor="COPY"
                      className="os-btn os-btn--outline os-btn--compact"
                      style={{ minHeight: 28, padding: '0 0.55rem', fontSize: '10.5px' }}
                    >
                      {copiedKey === 'official' ? <CheckIcon size={11} /> : <CopyIcon size={11} />}
                      <span>{copiedKey === 'official' ? 'COPIED' : 'COPY'}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="hud-label" style={{ color: 'var(--muted)' }}>
                    FOUNDER &amp; OWNER · {siteContent.brand.founder.name}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginTop: '0.3rem' }}>
                    <a href={`mailto:${siteContent.brand.ownerEmail}`} style={{ fontWeight: 600 }}>
                      {siteContent.brand.ownerEmail}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyAddr(siteContent.brand.ownerEmail, 'owner')}
                      data-cursor="COPY"
                      className="os-btn os-btn--outline os-btn--compact"
                      style={{ minHeight: 28, padding: '0 0.55rem', fontSize: '10.5px' }}
                    >
                      {copiedKey === 'owner' ? <CheckIcon size={11} /> : <CopyIcon size={11} />}
                      <span>{copiedKey === 'owner' ? 'COPIED' : 'COPY'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Abstract Topographic Map of Bangalore with Pulsing Locator */}
              <div className="os-panel" style={{ padding: '1.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
                    BTM STAGE 1 · BANGALORE
                  </span>
                  <span className="hud-label" style={{ color: 'var(--muted)', fontSize: '10px' }}>
                    ILLUSTRATION
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 150"
                  width="100%"
                  height="150"
                  role="img"
                  aria-label="Abstract topographic illustration of Bangalore with studio locator beacon"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--line)',
                  }}
                >
                  <path d="M0 110 Q 90 78, 180 96 T 360 88" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
                  <path d="M0 78 Q 110 48, 210 72 T 360 54" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
                  <path d="M0 44 Q 140 24, 240 42 T 360 30" fill="none" stroke="var(--line)" strokeWidth="1" />
                  <line x1="186" y1="0" x2="186" y2="150" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="74" x2="360" y2="74" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="186" cy="74" r="18" fill="none" stroke="var(--accent)" strokeWidth="1.2" opacity="0.45" />
                  <circle cx="186" cy="74" r="6" fill="var(--accent)" />
                </svg>
              </div>

              <SmartRouter onNavigate={onNavigate} compact />
            </div>

            {/* Right: Honest Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};
