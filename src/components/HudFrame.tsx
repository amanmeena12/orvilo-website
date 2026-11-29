import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { spatialState, useBangaloreClock } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';

/**
 * Global Viewport HUD Frame:
 * Thin 1px perimeter border, 14px corner L-brackets, and four real telemetry readouts:
 *  - Top-left: ORVILO // [route]
 *  - Top-right: BLR [hh:mm:ss IST]
 *  - Bottom-left: SCROLL 000% (real scroll ratio) (+ optional FPS when debug mode active)
 *  - Bottom-right: THEME: VOID | CHROME | SOLAR
 */
export const HudFrame: React.FC = () => {
  const { pathname } = useLocation();
  const { theme, debugFps } = useTheme();
  const istTime = useBangaloreClock();
  const [scrollPct, setScrollPct] = useState(0);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      const next = Math.min(100, Math.max(0, Math.round(spatialState.scrollProgress * 100)));
      setScrollPct(next);
      if (debugFps) setFps(spatialState.currentFps);
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [debugFps]);

  const routeTag = pathname === '/' ? 'HOME' : pathname.replace(/^\//, '').toUpperCase();
  const paddedScroll = String(scrollPct).padStart(3, '0');

  return (
    <div
      aria-hidden="true"
      className="spatial-hud-frame"
      style={{
        position: 'fixed',
        inset: 10,
        zIndex: 'var(--z-hud)',
        pointerEvents: 'none',
        border: '1px solid var(--line)',
      }}
    >
      {/* Four 14px L-corner brackets */}
      <span className="hud-corner hud-corner--tl" />
      <span className="hud-corner hud-corner--tr" />
      <span className="hud-corner hud-corner--bl" />
      <span className="hud-corner hud-corner--br" />

      {/* Top-left route telemetry (desktop only) */}
      <div
        className="hud-label hide-mobile"
        style={{
          position: 'fixed',
          bottom: 16,
          left: 22,
          color: 'var(--muted)',
          fontSize: '10.5px',
          display: 'none',
        }}
      />

      {/* Top-Left (below header line at inset corner) */}
      <span
        className="hud-label hide-mobile"
        style={{
          position: 'absolute',
          top: 4,
          left: 16,
          fontSize: '10px',
          color: 'var(--muted)',
        }}
      >
        ORVILO // [{routeTag}]
      </span>

      {/* Top-Right real BLR IST clock */}
      <span
        className="hud-label"
        style={{
          position: 'absolute',
          top: 4,
          right: 16,
          fontSize: '10px',
          color: 'var(--muted)',
        }}
      >
        BLR {istTime} IST
      </span>

      {/* Bottom-Left real scroll % (+ optional debug FPS) */}
      <span
        className="hud-label"
        style={{
          position: 'absolute',
          bottom: 4,
          left: 16,
          fontSize: '10px',
          color: 'var(--accent-text)',
        }}
      >
        SCROLL {paddedScroll}%{debugFps ? ` // ${fps} FPS` : ''}
      </span>

      {/* Bottom-Right active theme */}
      <span
        className="hud-label hide-mobile"
        style={{
          position: 'absolute',
          bottom: 4,
          right: 16,
          fontSize: '10px',
          color: 'var(--muted)',
        }}
      >
        THEME: {theme.toUpperCase()}
      </span>

      <style>{`
        .hud-corner {
          position: absolute;
          width: 14px;
          height: 14px;
          border-color: var(--hud);
        }
        .hud-corner--tl { top: -1px; left: -1px; border-top: 2px solid var(--hud); border-left: 2px solid var(--hud); }
        .hud-corner--tr { top: -1px; right: -1px; border-top: 2px solid var(--hud); border-right: 2px solid var(--hud); }
        .hud-corner--bl { bottom: -1px; left: -1px; border-bottom: 2px solid var(--hud); border-left: 2px solid var(--hud); }
        .hud-corner--br { bottom: -1px; right: -1px; border-bottom: 2px solid var(--hud); border-right: 2px solid var(--hud); }
      `}</style>
    </div>
  );
};
