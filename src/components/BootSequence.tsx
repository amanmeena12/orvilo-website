import React, { useEffect, useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { LogoPlate } from './LogoPlate';

interface BootSequenceProps {
  onComplete: () => void;
}

/**
 * Spatial OS Boot Sequence (~1.8s, once per session, skippable):
 * Mono telemetry lines print -> SVG checkmarks draw -> thin accent progress sweeps ->
 * ORVILO logo materialises with scan pass -> vertical clip-path exit reveals the Field.
 */
export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const { reduceMotion } = useTheme();
  const [pct, setPct] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finish = () => {
    if (exiting) return;
    sessionStorage.setItem('orvilo_booted', '1');
    setExiting(true);
    window.setTimeout(onComplete, 420);
  };

  useEffect(() => {
    if (reduceMotion) {
      sessionStorage.setItem('orvilo_booted', '1');
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1550;
    let raf = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setPct(Math.round(ratio * 100));
      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div
      role="status"
      aria-label="ORVILO Spatial OS initialising"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-curtain)',
        backgroundColor: 'var(--bg)',
        color: 'var(--ink)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        padding: '1.5rem',
        clipPath: exiting ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)',
        transition: 'clip-path 0.42s var(--ease-cinematic)',
      }}
    >
      <div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="hud-label" style={{ color: 'var(--accent-text)' }}>
          ORVILO // INITIALISING SPATIAL FIELD
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem', alignItems: 'center' }}>
          {['SOFTWARE', 'INTELLIGENCE', 'CREATIVITY'].map((disc, i) => {
            const visible = pct >= (i + 1) * 22;
            return (
              <span
                key={disc}
                className="hud-label"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: visible ? 'var(--ink)' : 'var(--muted)',
                  opacity: visible ? 1 : 0.35,
                  transition: 'opacity 0.2s ease',
                }}
              >
                <span>{disc}</span>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 7.5l3 3L11.5 4"
                    stroke="var(--accent-text)"
                    strokeWidth="1.8"
                    strokeDasharray="16"
                    strokeDashoffset={visible ? 0 : 16}
                    style={{ transition: 'stroke-dashoffset 0.25s ease' }}
                  />
                </svg>
              </span>
            );
          })}
        </div>

        <div
          style={{
            height: 2,
            width: '100%',
            backgroundColor: 'var(--line)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${pct}%`,
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
          <div
            style={{
              opacity: pct >= 55 ? 1 : 0,
              transform: pct >= 55 ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 0.3s ease, transform 0.3s var(--ease-expo)',
            }}
          >
            <LogoPlate
              src="/assets/logos/orvilo-mark.png"
              alt="ORVILO emblem"
              wordmark="ORVILO"
              height={28}
              compact
            />
          </div>
          <span className="hud-label" style={{ color: 'var(--muted)' }}>
            {String(pct).padStart(3, '0')}%
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={finish}
        className="os-btn os-btn--outline os-btn--compact"
      >
        Skip Boot
      </button>
    </div>
  );
};
