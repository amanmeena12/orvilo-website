import React, { useState } from 'react';
import { ProductStatus, siteContent } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/Icons';
import { DecodeText } from '../components/DecodeText';
import { DeviceScreen3D } from '../components/DeviceScreen3D';
import { LogoPlate } from '../components/LogoPlate';
import { StatusPill } from '../components/StatusPill';

interface ProductsPageProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

const FILTERS: { label: string; value: 'ALL' | ProductStatus }[] = [
  { label: 'All [04]', value: 'ALL' },
  { label: 'Live Application', value: 'LIVE APPLICATION' },
  { label: 'Preview', value: 'PREVIEW' },
  { label: 'GitHub Project', value: 'GITHUB PROJECT' },
];

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  usePageMeta({
    title: 'Products — ORVILO',
    description: 'Explore ORVILO live applications, preview deployments, and source repositories.',
    path: '/products',
  });

  const [filter, setFilter] = useState<'ALL' | ProductStatus>('ALL');
  const visible =
    filter === 'ALL'
      ? siteContent.products
      : siteContent.products.filter((p) => p.status === filter);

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
            <DecodeText text="[PRODUCTS] // CONFIRMED LAUNCH BAYS" />
          </div>
          <h1 className="h1-title">Live applications, previews &amp; source repositories.</h1>
          <p style={{ marginTop: '1rem', maxWidth: '58ch', color: 'var(--muted)' }}>
            Every ORVILO product displays its confirmed operational status: Live Application, Preview, or GitHub Project.
          </p>

          {/* Status Filter Chips */}
          <div role="group" aria-label="Filter products by status" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '1.75rem' }}>
            {FILTERS.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.value)}
                  className={active ? 'os-btn os-btn--primary os-btn--compact' : 'os-btn os-btn--outline os-btn--compact'}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="surface-1 section-pad">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
          {visible.map((p, idx) => (
            <article
              key={p.id}
              className="os-panel"
              style={{
                padding: 'clamp(1.35rem, 3vw, 2.25rem)',
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--line-strong)',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: '2rem',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                    <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
                      BAY [{String(idx + 1).padStart(2, '0')}]
                    </span>
                    <StatusPill status={p.status} />
                    <span className="hud-label" style={{ color: 'var(--muted)' }}>
                      {p.category}
                    </span>
                  </div>

                  {p.logoSrc ? (
                    <div style={{ marginBottom: '0.9rem' }}>
                      <LogoPlate src={p.logoSrc} alt={p.logoAlt} height={54} />
                    </div>
                  ) : (
                    /* Temporary wordmark until official AI INTERVIEWER logo is supplied */
                    <h2 className="h2-title" style={{ marginBottom: '0.75rem' }}>
                      {p.name}
                    </h2>
                  )}

                  <p style={{ margin: '0.5rem 0 1.1rem', color: 'var(--muted)' }}>{p.shortDesc}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.15rem' }}>
                    {p.features.map((f) => (
                      <span
                        key={f}
                        className="hud-label"
                        style={{
                          fontSize: '10.5px',
                          padding: '0.24rem 0.55rem',
                          borderRadius: 'var(--radius)',
                          backgroundColor: 'var(--surface)',
                          border: '1px solid var(--line)',
                          color: 'var(--ink)',
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {p.disclaimer && (
                    <p className="hud-label" style={{ margin: '0 0 1.1rem', color: 'var(--muted)', fontSize: '10.5px' }}>
                      NOTE // {p.disclaimer}
                    </p>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    {p.primaryCTA && (
                      <a
                        href={p.primaryCTA.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.primaryCTA.label} for ${p.name} (opens in a new tab)`}
                        data-cursor="OPEN"
                        className="os-btn os-btn--primary"
                      >
                        <span>{p.primaryCTA.label}</span>
                        <ExternalLinkIcon size={13} />
                      </a>
                    )}
                    <a
                      href={p.secondaryCTA.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.secondaryCTA.label} for ${p.name} (opens in a new tab)`}
                      data-cursor="OPEN"
                      className={p.primaryCTA ? 'os-btn os-btn--outline' : 'os-btn os-btn--primary'}
                    >
                      <span>{p.secondaryCTA.label}</span>
                      <ExternalLinkIcon size={13} />
                    </a>
                    <a
                      href={`/products/${p.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/products/${p.slug}`, e.currentTarget);
                      }}
                      data-cursor="VIEW"
                      className="os-btn os-btn--outline"
                    >
                      <span>Details</span>
                      <span className="os-btn__arrow">
                        <ArrowRightIcon size={13} />
                      </span>
                    </a>
                  </div>
                </div>

                <DeviceScreen3D product={p} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
