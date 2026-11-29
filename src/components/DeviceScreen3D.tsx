import React, { useState } from 'react';
import { ProductItem, siteContent } from '../data/siteContent';
import { useTheme } from '../hooks/useTheme';
import { ExternalLinkIcon } from './Icons';

interface DeviceScreen3DProps {
  product: ProductItem;
  showMobile?: boolean;
}

/**
 * 3D-Tilted Authentic Product Display (±6° cursor reaction + specular sweep).
 * Shows real captured desktop + companion mobile WebP screenshots for live/preview
 * products, and a clean GitHub repository frame for AI INTERVIEWER (never fake app UI).
 */
export const DeviceScreen3D: React.FC<DeviceScreen3DProps> = ({ product, showMobile = true }) => {
  const { reduceMotion } = useTheme();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 50 });
  const screen = siteContent.productScreens[product.id];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 9,
      ry: (nx - 0.5) * 11,
      lx: Math.round(nx * 100),
      ly: Math.round(ny * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, lx: 50, ly: 50 });

  if (!screen.desktopSrc) {
    // AI INTERVIEWER: honest repository-style card (no fake product dashboard)
    return (
      <div
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        data-cursor="VIEW"
        className="os-panel"
        style={{
          padding: '1.5rem',
          backgroundColor: 'var(--surface-2)',
          border: '1px solid var(--line-strong)',
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.28s var(--ease-expo)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '0.85rem',
            borderBottom: '1px solid var(--line)',
            marginBottom: '1rem',
          }}
        >
          <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
            REPOSITORY MANIFEST // SOURCE ONLY
          </span>
          <a
            href={product.secondaryCTA.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${product.name} repository on GitHub (opens in a new tab)`}
            className="hud-label"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--ink)' }}
          >
            <span>github.com</span>
            <ExternalLinkIcon size={11} />
          </a>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
            lineHeight: 1.7,
            color: 'var(--ink)',
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius)',
            padding: '1rem',
          }}
        >
          <div style={{ color: 'var(--muted)' }}>// amanmeena12/meena-ai-pro-interview</div>
          <div>STATUS ......: GITHUB PROJECT (NO PUBLIC WEB DEPLOYMENT)</div>
          <div>CATEGORY ....: AI-POWERED INTERVIEW PREPARATION</div>
          <div style={{ marginTop: '0.5rem', color: 'var(--accent-text)' }}>MODULES:</div>
          {product.features.map((f, i) => (
            <div key={f}>
              [{String(i + 1).padStart(2, '0')}] {f}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      data-cursor="VIEW"
      style={{
        position: 'relative',
        perspective: '1100px',
        paddingBottom: showMobile && screen.mobileSrc ? '1.5rem' : 0,
      }}
    >
      {/* Desktop 16:10 Viewport Frame */}
      <div
        className="os-panel"
        style={{
          overflow: 'hidden',
          border: '1px solid var(--line-strong)',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.28s var(--ease-expo)',
          position: 'relative',
          backgroundColor: 'var(--bg)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.48rem 0.85rem',
            backgroundColor: 'var(--surface)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <span className="hud-label" style={{ fontSize: '10.5px', color: 'var(--muted)' }}>
            {screen.hostLabel}
          </span>
          <span className="hud-label" style={{ fontSize: '10px', color: 'var(--accent-text)' }}>
            DESKTOP 1440×900
          </span>
        </div>

        <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: 'var(--surface-2)' }}>
          <img
            src={screen.desktopSrc}
            alt={screen.alt}
            width={1440}
            height={900}
            decoding="sync"
            style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'top center' }}
          />
          {/* Subtle moving specular reflection */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `radial-gradient(280px circle at ${tilt.lx}% ${tilt.ly}%, rgba(255,255,255,0.12), transparent 65%)`,
            }}
          />
        </div>
      </div>

      {/* Floating Companion Mobile Screen (390x844) */}
      {showMobile && screen.mobileSrc && (
        <div
          className="os-panel hide-mobile"
          style={{
            position: 'absolute',
            right: -10,
            bottom: 0,
            zIndex: 4,
            width: 'clamp(108px, 12vw, 136px)',
            overflow: 'hidden',
            border: '1px solid var(--line-strong)',
            backgroundColor: 'var(--bg)',
            transform: `rotateX(${tilt.rx * 0.7}deg) rotateY(${tilt.ry * 0.7}deg) translateZ(24px)`,
            transition: 'transform 0.32s var(--ease-expo)',
          }}
        >
          <div
            className="hud-label"
            style={{
              padding: '0.22rem 0.45rem',
              fontSize: '9px',
              backgroundColor: 'var(--surface)',
              borderBottom: '1px solid var(--line)',
              color: 'var(--muted)',
              textAlign: 'center',
            }}
          >
            390×844
          </div>
          <div style={{ width: '100%', aspectRatio: '9 / 17', overflow: 'hidden', backgroundColor: 'var(--surface-2)' }}>
            <img
              src={screen.mobileSrc}
              alt={`${product.name} mobile view`}
              decoding="sync"
              style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'top center' }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
