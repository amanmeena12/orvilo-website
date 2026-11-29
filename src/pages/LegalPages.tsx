import React, { useEffect, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalSection {
  id: string;
  heading: string;
  body: string;
}

const LegalDocumentLayout: React.FC<{
  title: string;
  sections: LegalSection[];
}> = ({ title, sections }) => {
  const [activeId, setActiveId] = useState(sections[0]?.id || '');

  useEffect(() => {
    const onScroll = () => {
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveId(sec.id);
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  return (
    <div className="spatial-layer">
      <section
        className="surface-translucent section-pad"
        style={{ paddingTop: 'clamp(7.5rem, 14vh, 10rem)' }}
      >
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
            [PLACEHOLDER – confirm with company/legal]
          </div>
          <h1 className="h1-title" style={{ marginBottom: '2.25rem' }}>
            {title}
          </h1>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(200px, 260px) minmax(0, 1fr)',
              gap: '2.25rem',
              alignItems: 'start',
            }}
            className="legal-grid"
          >
            {/* Sticky Table of Contents */}
            <aside style={{ position: 'sticky', top: '6.5rem' }}>
              <nav aria-label={`${title} contents`} className="os-panel" style={{ padding: '1rem' }}>
                <div className="hud-label" style={{ color: 'var(--muted)', marginBottom: '0.6rem' }}>
                  CONTENTS
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="hud-label"
                        style={{
                          display: 'block',
                          padding: '0.35rem 0.5rem',
                          borderRadius: 'var(--radius)',
                          backgroundColor: activeId === s.id ? 'var(--surface-2)' : 'transparent',
                          color: activeId === s.id ? 'var(--accent-text)' : 'var(--muted)',
                        }}
                      >
                        0{i + 1} · {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Legal Sections */}
            <div className="os-panel" style={{ padding: 'clamp(1.5rem, 3vw, 2.5rem)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {sections.map((s) => (
                <section key={s.id} id={s.id}>
                  <h2 className="h2-title" style={{ fontSize: '1.35rem' }}>
                    {s.heading}
                  </h2>
                  <p style={{ margin: '0.65rem 0 0', color: 'var(--muted)' }}>{s.body}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 820px) {
          .legal-grid {
            grid-template-columns: 1fr !important;
          }
          .legal-grid aside {
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
};

export const PrivacyPage: React.FC = () => {
  usePageMeta({
    title: 'Privacy Policy — ORVILO',
    description: 'Privacy Policy notice for the ORVILO corporate website.',
    path: '/privacy',
  });

  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      sections={[
        {
          id: 'overview',
          heading: 'Overview & Data Scope',
          body: `[PLACEHOLDER – confirm with company/legal] This Privacy Policy outlines how ${siteContent.brand.name} (${siteContent.brand.location}) handles basic contact enquiries sent voluntarily to ${siteContent.brand.officialEmail}.`,
        },
        {
          id: 'local-prefs',
          heading: 'Browser Preferences',
          body: 'This website stores only optional interface preferences in browser localStorage (active workspace theme, sound toggle, reduced motion preference, and optional session boot flag). No cross-site advertising trackers are embedded.',
        },
        {
          id: 'external-products',
          heading: 'External Applications & GitHub Links',
          body: 'External links to live applications (KRISHIMITRA, VIDYAZEN), preview deployments (VIBESHIELD AI preview), and GitHub source repositories open in new tabs and follow their own privacy policies and terms.',
        },
        {
          id: 'contact',
          heading: 'Contact for Privacy Questions',
          body: `[PLACEHOLDER – confirm with company/legal] Direct privacy enquiries to ${siteContent.brand.officialEmail}.`,
        },
      ]}
    />
  );
};

export const TermsPage: React.FC = () => {
  usePageMeta({
    title: 'Terms & Conditions — ORVILO',
    description: 'Terms and Conditions notice for the ORVILO corporate website.',
    path: '/terms',
  });

  return (
    <LegalDocumentLayout
      title="Terms & Conditions"
      sections={[
        {
          id: 'acceptance',
          heading: 'Site Purpose & Information',
          body: `[PLACEHOLDER – confirm with company/legal] This website presents official information about ${siteContent.brand.name}, founded by ${siteContent.brand.founder.name} in ${siteContent.brand.location}.`,
        },
        {
          id: 'status-labels',
          heading: 'Product Status Disclosures',
          body: 'Products displayed on this site carry explicit status indicators: LIVE APPLICATION, PREVIEW, or GITHUB PROJECT. Preview deployments such as VIBESHIELD AI are evaluation/test environments and not guarantees against security vulnerabilities.',
        },
        {
          id: 'external-terms',
          heading: 'External Product & Repository Terms',
          body: 'Each external web application, preview deployment, and GitHub repository is governed by its own standalone license, hosting terms, and service boundaries.',
        },
        {
          id: 'governing-law',
          heading: 'Governing Jurisdiction Placeholder',
          body: '[PLACEHOLDER – confirm with company/legal] Specify registered business entity number and governing jurisdiction in Karnataka, India upon legal review.',
        },
      ]}
    />
  );
};
