import React from 'react';
import { siteContent } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowRightIcon } from '../components/Icons';
import { DecodeText } from '../components/DecodeText';
import { LogoPlate } from '../components/LogoPlate';

interface AboutPageProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  usePageMeta({
    title: 'About ORVILO — Software. Intelligence. Creativity.',
    description: `${siteContent.brand.name} — ${siteContent.brand.positioning} Founded by ${siteContent.brand.founder.name} in ${siteContent.brand.location}.`,
    path: '/about',
  });

  return (
    <div className="spatial-layer">
      <section
        className="surface-translucent"
        style={{
          paddingTop: 'clamp(7.5rem, 14vh, 10rem)',
          paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.75rem' }}>
            <DecodeText text="[ABOUT] // COMPANY OVERVIEW" />
          </div>
          <h1 className="h1-title">{siteContent.brand.statement}</h1>
          <p style={{ marginTop: '1.25rem', maxWidth: '58ch', color: 'var(--muted)', fontSize: '1.08rem' }}>
            {siteContent.brand.positioning} Based in {siteContent.brand.location}, ORVILO develops practical software systems, accountable AI workflows, and motion-driven visual storytelling.
          </p>
          <div style={{ marginTop: '1.75rem' }}>
            <LogoPlate src="/assets/logos/orvilo-logo.png" alt="ORVILO full corporate logo" height={54} />
          </div>
        </div>
      </section>

      <section className="surface-1 section-pad">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div className="os-panel bracket-box" style={{ padding: '1.75rem' }}>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
                {siteContent.visionMission.visionTag}
              </div>
              <h2 className="h2-title">{siteContent.visionMission.visionHeading}</h2>
              <p style={{ marginTop: '0.75rem', color: 'var(--muted)' }}>{siteContent.visionMission.visionBody}</p>
            </div>
            <div className="os-panel bracket-box" style={{ padding: '1.75rem' }}>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
                {siteContent.visionMission.missionTag}
              </div>
              <h2 className="h2-title">{siteContent.visionMission.missionHeading}</h2>
              <p style={{ marginTop: '0.75rem', color: 'var(--muted)' }}>{siteContent.visionMission.missionBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Think — 4 Station Markers on Vertical Route Line */}
      <section className="surface-bg section-pad">
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
            <DecodeText text="[ROUTE] // HOW WE THINK" />
          </div>
          <h2 className="h1-title" style={{ marginBottom: '2.25rem' }}>
            Four operating convictions.
          </h2>

          <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--line-strong)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {siteContent.aboutPhilosophy.map((item) => (
              <div key={item.step} className="os-panel" style={{ padding: '1.5rem', position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-2.4rem',
                    top: '1.65rem',
                    width: 11,
                    height: 11,
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent)',
                    border: '2px solid var(--bg)',
                  }}
                />
                <div className="hud-label" style={{ color: 'var(--accent-text)' }}>
                  STATION [{item.step}]
                </div>
                <h3 className="h2-title" style={{ marginTop: '0.4rem', fontSize: '1.25rem' }}>
                  {item.title}
                </h3>
                <p style={{ margin: '0.55rem 0 0', color: 'var(--muted)' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-2 section-pad">
        <div className="container">
          <div className="os-panel" style={{ padding: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
            <div>
              <div className="hud-label" style={{ color: 'var(--accent-text)' }}>
                [FOUNDER &amp; OWNER]
              </div>
              <h2 className="h2-title" style={{ marginTop: '0.4rem' }}>
                {siteContent.brand.founder.name}
              </h2>
              <p style={{ margin: '0.6rem 0 0', color: 'var(--muted)', maxWidth: '55ch' }}>
                {siteContent.brand.founder.bioPlaceholder}
              </p>
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact', e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--primary"
            >
              <span>Connect with ORVILO</span>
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
