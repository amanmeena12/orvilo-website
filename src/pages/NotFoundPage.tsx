import React from 'react';
import { siteContent } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowRightIcon } from '../components/Icons';
import { DecodeText } from '../components/DecodeText';

interface NotFoundPageProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  usePageMeta({
    title: '404 Signal Lost — ORVILO',
    description: 'Requested Spatial OS route not found.',
    path: '/404',
  });

  return (
    <div className="spatial-layer">
      <section
        className="surface-translucent"
        style={{
          minHeight: '85svh',
          paddingTop: 'clamp(8rem, 16vh, 11rem)',
          paddingBottom: '4rem',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-2)', marginBottom: '0.65rem' }}>
            <DecodeText text="[ERR 404] // SIGNAL LOST" />
          </div>
          <h1 className="display-title">SIGNAL LOST.</h1>
          <p style={{ marginTop: '1rem', maxWidth: '52ch', color: 'var(--muted)' }}>
            The requested Spatial OS sector could not be resolved. Select a confirmed route below or return home.
          </p>

          {/* Terminal Route Prompt */}
          <div
            className="os-panel"
            style={{
              marginTop: '1.75rem',
              padding: '1.25rem',
              maxWidth: 520,
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--line-strong)',
            }}
          >
            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.75rem' }}>
              AVAILABLE ROUTES // CLICK TO NAVIGATE
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {siteContent.navigation.map((nav) => (
                <li key={nav.path}>
                  <a
                    href={nav.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(nav.path, e.currentTarget);
                    }}
                    className="hud-label"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '0.45rem 0.65rem',
                      borderRadius: 'var(--radius)',
                      backgroundColor: 'var(--bg)',
                      border: '1px solid var(--line)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span>&gt; {nav.label}</span>
                    <span style={{ color: 'var(--muted)' }}>{nav.path}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: '1.75rem' }}>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', e.currentTarget);
              }}
              data-cursor="HOME"
              className="os-btn os-btn--primary"
            >
              <span>Return home</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={13} />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
