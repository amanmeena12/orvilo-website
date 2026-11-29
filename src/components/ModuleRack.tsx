import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { playSpatialClick } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon } from './Icons';

interface ModuleRackProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

/**
 * Live procedural shader-style canvas preview for each service module:
 *  - software: scrolling code telemetry lines
 *  - intelligence: pulsing node data graph
 *  - creativity: bezier motion curve + live playhead
 * Reads active theme tokens via getComputedStyle so Void/Chrome/Solar recolour live.
 */
const ModuleLiveVisual: React.FC<{ kind: 'software' | 'intelligence' | 'creativity'; seed: number }> = ({
  kind,
  seed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, reduceMotion } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim() || '#C6FF3D';
    const accent3 = styles.getPropertyValue('--accent-3').trim() || '#7AE7FF';
    const ink = styles.getPropertyValue('--ink').trim() || '#F2F4F0';
    const line = styles.getPropertyValue('--line-strong').trim() || 'rgba(255,255,255,0.2)';

    const w = 280;
    const h = 112;
    canvas.width = w;
    canvas.height = h;

    let raf = 0;
    let inView = false;
    const draw = (tMs: number) => {
      const t = reduceMotion ? seed * 1.4 : tMs * 0.001 + seed * 1.2;
      ctx.clearRect(0, 0, w, h);

      // Subtle hairline grid
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      for (let x = 28; x < w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      if (kind === 'software') {
        const scrollOffset = (t * 22) % 18;
        for (let i = 0; i < 6; i++) {
          const y = 14 + i * 18 - scrollOffset;
          const len = 70 + ((i * 37 + seed * 29) % 140);
          ctx.fillStyle = i % 3 === 0 ? accent : ink;
          ctx.globalAlpha = i % 3 === 0 ? 0.9 : 0.45;
          ctx.fillRect(18 + ((i % 2) * 14), y < -6 ? y + 108 : y, len, 3);
        }
        ctx.globalAlpha = 1;
      } else if (kind === 'intelligence') {
        const nodes = [
          { x: 42, y: 34 },
          { x: 112, y: 74 },
          { x: 170, y: 28 },
          { x: 238, y: 68 },
          { x: 138, y: 42 },
        ];
        ctx.strokeStyle = line;
        ctx.lineWidth = 1.2;
        for (let i = 0; i < nodes.length - 1; i++) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[i + 1].x, nodes[i + 1].y);
          ctx.stroke();
        }
        const pulseIdx = Math.floor(t * 2) % nodes.length;
        nodes.forEach((n, idx) => {
          const active = idx === pulseIdx;
          ctx.beginPath();
          ctx.arc(n.x, n.y, active ? 5.5 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = active ? accent : accent3;
          ctx.fill();
        });
      } else {
        // Creativity: keyframe bezier curve + sweeping playhead
        ctx.beginPath();
        ctx.moveTo(16, 86);
        ctx.bezierCurveTo(95, 86, 130, 22, 264, 24);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        const playX = 16 + ((t * 48) % 248);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(playX, 10);
        ctx.lineTo(playX, h - 10);
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.fillRect(playX - 3, 8, 6, 6);
      }

      if (!reduceMotion && inView) {
        raf = requestAnimationFrame(draw);
      }
    };

    if (reduceMotion) {
      draw(0);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    draw(0);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [kind, seed, theme, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        width: '100%',
        height: 112,
        display: 'block',
        backgroundColor: 'var(--bg)',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--line)',
      }}
    />
  );
};

export const ModuleRack: React.FC<ModuleRackProps> = ({ onNavigate }) => {
  const { soundEnabled } = useTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const flatModules = siteContent.services.flatMap((orbit) =>
    orbit.services.map((srv, idx) => ({
      orbitLabel: orbit.shortTitle,
      orbitKind: orbit.id,
      seed: idx + (orbit.id === 'software' ? 1 : orbit.id === 'intelligence' ? 4 : 7),
      ...srv,
    }))
  );

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.25rem',
      }}
    >
      {flatModules.map((mod) => {
        const active = hoveredId === mod.id;
        return (
          <article
            key={mod.id}
            tabIndex={0}
            onMouseEnter={() => setHoveredId(mod.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(mod.id)}
            onBlur={() => setHoveredId(null)}
            data-cursor="VIEW"
            className="os-panel bracket-box"
            style={{
              padding: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.1rem',
              minHeight: 370,
              borderColor: active ? 'var(--accent)' : 'var(--line)',
              transform: active ? 'perspective(900px) rotateX(2deg) translateY(-4px)' : 'none',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.85rem',
                }}
              >
                <span className="hud-label" style={{ color: 'var(--accent-text)', fontWeight: 700 }}>
                  [{mod.number}] {mod.orbitLabel}
                </span>
                <span className="hud-label" style={{ fontSize: '10px', color: 'var(--muted)' }}>
                  ILLUSTRATION
                </span>
              </div>

              <ModuleLiveVisual kind={mod.orbitKind} seed={mod.seed} />

              <h3 className="h2-title" style={{ fontSize: '1.25rem', marginTop: '1rem' }}>
                {mod.title}
              </h3>
              <p style={{ margin: '0.55rem 0 0', fontSize: '0.95rem', color: 'var(--muted)' }}>
                {mod.description}
              </p>

              <ul
                style={{
                  margin: '0.85rem 0 0',
                  paddingLeft: '1.1rem',
                  fontSize: '0.88rem',
                  color: 'var(--ink)',
                  opacity: active ? 1 : 0.78,
                  transition: 'opacity 0.25s ease',
                }}
              >
                {mod.bullets.map((b) => (
                  <li key={b} style={{ marginBottom: '0.28rem' }}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`/contact?subject=${encodeURIComponent(mod.contactSubject)}`}
              onClick={(e) => {
                e.preventDefault();
                playSpatialClick(soundEnabled, 600);
                onNavigate(`/contact?subject=${encodeURIComponent(mod.contactSubject)}`, e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--outline os-btn--compact"
              style={{ alignSelf: 'flex-start' }}
            >
              <span>Discuss this service</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={12} />
              </span>
            </a>
          </article>
        );
      })}
    </div>
  );
};
