import React from 'react';
import { siteContent } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowRightIcon } from '../components/Icons';
import { DecodeText } from '../components/DecodeText';
import { ModuleRack } from '../components/ModuleRack';

interface ServicesPageProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  usePageMeta({
    title: 'Services — ORVILO',
    description: 'Software Engineering & SaaS, AI Systems & Automation, and 2D/3D Animation & Creative Video.',
    path: '/services',
  });

  return (
    <div className="spatial-layer">
      <section
        className="surface-translucent"
        style={{
          paddingTop: 'clamp(7.5rem, 14vh, 10rem)',
          paddingBottom: 'clamp(3rem, 5vw, 4.5rem)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.65rem' }}>
            <DecodeText text="[SERVICES] // THREE DISCIPLINES · SIX MODULES" />
          </div>
          <h1 className="h1-title">Software, Intelligence &amp; Creative Production.</h1>
          <p style={{ marginTop: '1rem', maxWidth: '58ch', color: 'var(--muted)' }}>
            {siteContent.brand.positioning} Inspect any module below and jump directly to the contact form with its subject prefilled.
          </p>
        </div>
      </section>

      {/* Three Detailed Discipline Sections */}
      {siteContent.services.map((orbit, idx) => (
        <section
          key={orbit.id}
          className={idx % 2 === 0 ? 'surface-1 section-pad' : 'surface-bg section-pad'}
        >
          <div className="container">
            <div style={{ marginBottom: '2rem' }}>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.5rem' }}>
                [{orbit.orbitNumber}] {orbit.shortTitle}
              </div>
              <h2 className="h1-title">{orbit.title}</h2>
              <p style={{ marginTop: '0.75rem', maxWidth: '60ch', color: 'var(--muted)' }}>{orbit.summary}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
              {orbit.services.map((srv) => (
                <article key={srv.id} className="os-panel bracket-box" style={{ padding: '1.6rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
                  <div>
                    <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.5rem' }}>
                      MODULE [{srv.number}]
                    </div>
                    <h3 className="h2-title" style={{ fontSize: '1.35rem' }}>
                      {srv.title}
                    </h3>
                    <p style={{ margin: '0.6rem 0 1rem', color: 'var(--muted)' }}>{srv.description}</p>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {srv.bullets.map((b) => (
                        <li key={b} style={{ fontSize: '0.93rem' }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`/contact?subject=${encodeURIComponent(srv.contactSubject)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/contact?subject=${encodeURIComponent(srv.contactSubject)}`, e.currentTarget);
                    }}
                    data-cursor="OPEN"
                    className="os-btn os-btn--primary os-btn--compact"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    <span>Discuss this service</span>
                    <span className="os-btn__arrow">
                      <ArrowRightIcon size={12} />
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Process Route Line */}
      <section className="surface-2 section-pad">
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
            [PROCESS] // DELIVERY ROUTE
          </div>
          <h2 className="h1-title" style={{ marginBottom: '2rem' }}>
            Talk -&gt; Plan -&gt; Build -&gt; Refine -&gt; Launch.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1rem', marginBottom: '3rem' }}>
            {siteContent.servicesProcess.map((step, i) => (
              <div key={step} className="os-panel" style={{ padding: '1.25rem' }}>
                <div className="hud-label" style={{ color: 'var(--accent-text)' }}>
                  PHASE 0{i + 1}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', marginTop: '0.35rem' }}>
                  {step}
                </div>
              </div>
            ))}
          </div>

          <ModuleRack onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
};
