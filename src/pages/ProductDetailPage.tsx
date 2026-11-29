import React from 'react';
import { useParams } from 'react-router-dom';
import { siteContent } from '../data/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/Icons';
import { DecodeText } from '../components/DecodeText';
import { DeviceScreen3D } from '../components/DeviceScreen3D';
import { LogoPlate } from '../components/LogoPlate';
import { StatusPill } from '../components/StatusPill';
import { NotFoundPage } from './NotFoundPage';

interface ProductDetailPageProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onNavigate }) => {
  const { slug } = useParams<{ slug: string }>();
  const product = siteContent.products.find((p) => p.slug === slug);

  usePageMeta({
    title: product ? `${product.name} — ORVILO` : 'Product Not Found — ORVILO',
    description: product ? product.tagline : 'ORVILO Product Specification.',
    path: `/products/${slug || ''}`,
  });

  if (!product) {
    return <NotFoundPage onNavigate={onNavigate} />;
  }

  return (
    <div className="spatial-layer">
      {/* Full-Viewport Device Scene Hero */}
      <section
        className="surface-translucent"
        style={{
          paddingTop: 'clamp(7.5rem, 14vh, 10rem)',
          paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.7rem', marginBottom: '1.25rem' }}>
            <StatusPill status={product.status} />
            <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
              <DecodeText text={product.category} />
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
            }}
          >
            <div>
              {product.logoSrc ? (
                <div style={{ marginBottom: '1.15rem' }}>
                  <LogoPlate src={product.logoSrc} alt={product.logoAlt} height={64} />
                </div>
              ) : (
                /* Temporary text wordmark until official AI INTERVIEWER logo is supplied */
                <h1 className="h1-title" style={{ marginBottom: '0.75rem' }}>
                  {product.name}
                </h1>
              )}

              <h2 className="h2-title" style={{ fontSize: 'clamp(1.25rem, 2.3vw, 1.85rem)', marginTop: '0.4rem' }}>
                {product.tagline}
              </h2>
              <p style={{ margin: '1rem 0 0', color: 'var(--muted)' }}>{product.overview}</p>

              {product.disclaimer && (
                <p className="hud-label" style={{ marginTop: '1rem', color: 'var(--accent-text)' }}>
                  NOTE // {product.disclaimer}
                </p>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.6rem' }}>
                {product.primaryCTA && (
                  <a
                    href={product.primaryCTA.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.primaryCTA.label} for ${product.name} (opens in a new tab)`}
                    data-cursor="OPEN"
                    className="os-btn os-btn--primary"
                  >
                    <span>{product.primaryCTA.label}</span>
                    <ExternalLinkIcon size={13} />
                  </a>
                )}

                <a
                  href={product.secondaryCTA.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${product.secondaryCTA.label} for ${product.name} (opens in a new tab)`}
                  data-cursor="OPEN"
                  className={product.primaryCTA ? 'os-btn os-btn--outline' : 'os-btn os-btn--primary'}
                >
                  <span>{product.secondaryCTA.label}</span>
                  <ExternalLinkIcon size={13} />
                </a>

                <a
                  href={`/contact?subject=${encodeURIComponent('Product enquiry')}&message=${encodeURIComponent(
                    `Hello ORVILO team, I would like to enquire about ${product.name}.`
                  )}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(
                      `/contact?subject=${encodeURIComponent('Product enquiry')}&message=${encodeURIComponent(
                        `Hello ORVILO team, I would like to enquire about ${product.name}.`
                      )}`,
                      e.currentTarget
                    );
                  }}
                  data-cursor="OPEN"
                  className="os-btn os-btn--outline"
                >
                  <span>Enquire about {product.name}</span>
                  <span className="os-btn__arrow">
                    <ArrowRightIcon size={13} />
                  </span>
                </a>
              </div>
            </div>

            <DeviceScreen3D product={product} />
          </div>
        </div>
      </section>

      {/* Key Features as HUD Rows */}
      <section className="surface-1 section-pad">
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
            [CAPABILITIES] // CONFIRMED FEATURE SET
          </div>
          <h2 className="h1-title" style={{ marginBottom: '1.75rem' }}>
            Key capabilities.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {product.features.map((f, i) => (
              <div
                key={f}
                className="os-panel"
                style={{
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
                  [{String(i + 1).padStart(2, '0')}]
                </span>
                <span style={{ flex: 1, fontWeight: 500 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — 3 Numbered Steps */}
      <section className="surface-bg section-pad">
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
            [WORKFLOW] // HOW IT WORKS
          </div>
          <h2 className="h1-title" style={{ marginBottom: '2rem' }}>
            Operational sequence.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {product.howItWorks.map((step) => (
              <div key={step.step} className="os-panel bracket-box" style={{ padding: '1.5rem' }}>
                <div className="hud-label" style={{ color: 'var(--accent-text)' }}>
                  STEP [{step.step}]
                </div>
                <h3 className="h2-title" style={{ fontSize: '1.22rem', marginTop: '0.45rem' }}>
                  {step.title}
                </h3>
                <p style={{ margin: '0.6rem 0 0', color: 'var(--muted)' }}>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
