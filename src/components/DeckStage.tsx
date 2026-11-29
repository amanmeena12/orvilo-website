import React from 'react';
import { siteContent } from '../data/siteContent';
import { playSpatialClick } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon, ExternalLinkIcon } from './Icons';
import { DeviceScreen3D } from './DeviceScreen3D';
import { LogoPlate } from './LogoPlate';
import { StatusPill } from './StatusPill';

interface DeckStageProps {
  activeIdx: number;
  onSelect: (idx: number) => void;
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

/**
 * Spatial Product Launch Deck ([01]–[04]):
 * Left vertical index rail lets visitors jump directly or advance via scroll.
 * Features authentic captured product screens in 3D tilted device frames,
 * protective neutral logo plates, operational status pills, and separated Open vs Source CTAs.
 */
export const DeckStage: React.FC<DeckStageProps> = ({ activeIdx, onSelect, onNavigate }) => {
  const { soundEnabled } = useTheme();
  const products = siteContent.products;
  const product = products[activeIdx] || products[0];
  const screen = siteContent.productScreens[product.id];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(200px, 240px) minmax(0, 1fr)',
        gap: 'clamp(1.25rem, 3vw, 2.5rem)',
        alignItems: 'start',
      }}
      className="deck-stage-grid"
    >
      {/* Left Bay Index Rail */}
      <div
        role="tablist"
        aria-label="Product launch bays"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}
      >
        {products.map((p, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                playSpatialClick(soundEnabled, 580);
                onSelect(idx);
              }}
              data-cursor="VIEW"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '0.2rem',
                padding: '0.78rem 0.9rem',
                borderRadius: 'var(--radius)',
                backgroundColor: active ? 'var(--surface-2)' : 'var(--surface)',
                border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                color: 'var(--ink)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span className="hud-label" style={{ color: active ? 'var(--accent-text)' : 'var(--muted)', fontSize: '10.5px' }}>
                [{String(idx + 1).padStart(2, '0')}] // {p.status}
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.96rem' }}>
                {p.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Active Runway Bay */}
      <div
        className="os-panel"
        style={{
          padding: 'clamp(1.25rem, 3vw, 2.25rem)',
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--line-strong)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(1.5rem, 3.5vw, 2.75rem)',
            alignItems: 'center',
          }}
        >
          {/* Product Metadata & Separated Open / Source CTAs */}
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <StatusPill status={product.status} />
              <span className="hud-label" style={{ color: 'var(--muted)' }}>
                {screen.hostLabel}
              </span>
            </div>

            {product.logoSrc ? (
              <div style={{ marginBottom: '0.9rem' }}>
                <LogoPlate src={product.logoSrc} alt={product.logoAlt} height={54} />
              </div>
            ) : (
              /* Temporary text wordmark until official AI INTERVIEWER logo is supplied */
              <h3 className="h2-title" style={{ marginBottom: '0.75rem' }}>
                {product.name}
              </h3>
            )}

            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.45rem' }}>
              {product.category}
            </div>
            <p style={{ margin: '0 0 1rem', color: 'var(--muted)' }}>{product.shortDesc}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.1rem' }}>
              {product.features.map((f) => (
                <span
                  key={f}
                  className="hud-label"
                  style={{
                    fontSize: '10.5px',
                    padding: '0.25rem 0.55rem',
                    borderRadius: 'var(--radius)',
                    backgroundColor: 'var(--surface-2)',
                    border: '1px solid var(--line)',
                    color: 'var(--ink)',
                  }}
                >
                  {f}
                </span>
              ))}
            </div>

            {product.disclaimer && (
              <p className="hud-label" style={{ margin: '0 0 1.1rem', color: 'var(--muted)', fontSize: '10.5px' }}>
                NOTE // {product.disclaimer}
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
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
                href={`/products/${product.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  playSpatialClick(soundEnabled, 560);
                  onNavigate(`/products/${product.slug}`, e.currentTarget);
                }}
                data-cursor="VIEW"
                className="os-btn os-btn--outline"
              >
                <span>Specs</span>
                <span className="os-btn__arrow">
                  <ArrowRightIcon size={13} />
                </span>
              </a>
            </div>
          </div>

          {/* Real 3D Screenshot Display */}
          <DeviceScreen3D product={product} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .deck-stage-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
