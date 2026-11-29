import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { playSpatialClick, spatialState } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';

/**
 * Creative Studio — Horizontal Non-Linear Timeline Editor:
 * Tracks, clips, and a scroll/hover-scrubbed playhead driving procedural sample animations
 * (labelled "SAMPLE MOTION — real work coming" until production reels are provided).
 */
export const TimelineEditor: React.FC = () => {
  const { theme, reduceMotion, soundEnabled } = useTheme();
  const tracks = siteContent.creativeTimeline.tracks;
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrubProgress, setScrubProgress] = useState(0.32);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim() || '#C6FF3D';
    const accent2 = styles.getPropertyValue('--accent-2').trim() || '#FF5A36';
    const accent3 = styles.getPropertyValue('--accent-3').trim() || '#7AE7FF';
    const ink = styles.getPropertyValue('--ink').trim() || '#F2F4F0';
    const line = styles.getPropertyValue('--line-strong').trim() || 'rgba(255,255,255,0.2)';

    const w = 640;
    const h = 360;
    canvas.width = w;
    canvas.height = h;

    let raf = 0;
    const draw = (ms: number) => {
      const time = reduceMotion ? scrubProgress * 6 : ms * 0.001 + scrubProgress * 2.5;
      ctx.clearRect(0, 0, w, h);

      // Viewport grid
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      for (let x = 40; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 40; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w / 2;
      const cy = h / 2;

      if (activeIdx === 1) {
        // 3D Animation: rotating wireframe octahedron + XYZ axis gizmo
        const pts: [number, number, number][] = [
          [0, -1, 0],
          [1, 0, 0],
          [0, 0, 1],
          [-1, 0, 0],
          [0, 0, -1],
          [0, 1, 0],
        ];
        const ay = time * 0.9;
        const ax = 0.45;
        const proj = pts.map(([x, y, z]) => {
          const rx = x * Math.cos(ay) - z * Math.sin(ay);
          const rz = x * Math.sin(ay) + z * Math.cos(ay);
          const ry = y * Math.cos(ax) - rz * Math.sin(ax);
          const scale = 115;
          return [cx + rx * scale, cy + ry * scale];
        });
        const edges = [
          [0, 1], [0, 2], [0, 3], [0, 4],
          [5, 1], [5, 2], [5, 3], [5, 4],
          [1, 2], [2, 3], [3, 4], [4, 1],
        ];
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.8;
        edges.forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(proj[a][0], proj[a][1]);
          ctx.lineTo(proj[b][0], proj[b][1]);
          ctx.stroke();
        });
        // Axis gizmo
        ctx.strokeStyle = accent2;
        ctx.beginPath(); ctx.moveTo(60, h - 54); ctx.lineTo(106, h - 54); ctx.stroke();
        ctx.strokeStyle = accent3;
        ctx.beginPath(); ctx.moveTo(60, h - 54); ctx.lineTo(60, h - 100); ctx.stroke();
      } else {
        // Bezier spline rig & moving playhead node
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = 60; x <= w - 60; x += 6) {
          const u = (x - 60) / (w - 120);
          const y = cy + Math.sin(u * Math.PI * (2 + activeIdx * 0.5) + time) * 64;
          if (x === 60) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Keyframe diamonds
        for (let k = 0; k <= 4; k++) {
          const u = k / 4;
          const kx = 60 + u * (w - 120);
          const ky = cy + Math.sin(u * Math.PI * (2 + activeIdx * 0.5) + time) * 64;
          ctx.fillStyle = ink;
          ctx.fillRect(kx - 4, ky - 4, 8, 8);
        }
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    if (reduceMotion) draw(0);
    else raf = requestAnimationFrame(draw);

    return () => cancelAnimationFrame(raf);
  }, [activeIdx, scrubProgress, theme, reduceMotion]);

  const activeTrack = tracks[activeIdx];
  const playheadPct = Math.round(((spatialState.scrollProgress * 0.35 + scrubProgress) % 1) * 100);

  return (
    <div
      className="os-panel"
      style={{
        padding: 'clamp(1.2rem, 3vw, 2rem)',
        backgroundColor: 'var(--surface)',
        border: '1px solid var(--line-strong)',
      }}
    >
      {/* NLE Preview Monitor (16:9 canvas slot) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}
      >
        <div
          data-cursor="PLAY"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setScrubProgress(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
          }}
          style={{
            position: 'relative',
            aspectRatio: '16 / 9',
            borderRadius: 'var(--radius)',
            overflow: 'hidden',
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--line-strong)',
          }}
        >
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`${activeTrack.label} procedural motion sample viewport`}
            style={{ width: '100%', height: '100%' }}
          />
          <div
            className="hud-label"
            style={{
              position: 'absolute',
              top: 10,
              left: 12,
              padding: '0.2rem 0.5rem',
              borderRadius: 'var(--radius)',
              backgroundColor: 'var(--header-bg)',
              border: '1px solid var(--line)',
              color: 'var(--accent-text)',
              fontSize: '10px',
            }}
          >
            SAMPLE MOTION — REAL WORK COMING
          </div>
          <div
            className="hud-label"
            style={{
              position: 'absolute',
              bottom: 10,
              right: 12,
              color: 'var(--muted)',
              fontSize: '10px',
            }}
          >
            TC {activeTrack.duration} // TRACK {activeTrack.index}
          </div>
        </div>

        <div>
          <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
            CLIP [{activeTrack.index}] // {activeTrack.duration}
          </span>
          <h3 className="h2-title" style={{ marginTop: '0.45rem' }}>
            {activeTrack.label}
          </h3>
          <p style={{ marginTop: '0.65rem', color: 'var(--muted)' }}>{activeTrack.caption}</p>
          <p className="hud-label" style={{ marginTop: '1rem', color: 'var(--muted)', fontSize: '10.5px' }}>
            {siteContent.creativeTimeline.note}
          </p>
        </div>
      </div>

      {/* Horizontal NLE Timeline Tracks & Playhead */}
      <div
        style={{
          position: 'relative',
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--line)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${Math.max(4, Math.min(96, playheadPct))}%`,
            width: 1,
            backgroundColor: 'var(--accent)',
            pointerEvents: 'none',
            zIndex: 3,
          }}
        />

        <div
          role="tablist"
          aria-label="Creative studio timeline clips"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '0.6rem',
          }}
        >
          {tracks.map((track, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-cursor="PLAY"
                onClick={() => {
                  playSpatialClick(soundEnabled, 640);
                  setActiveIdx(idx);
                }}
                onMouseEnter={() => setActiveIdx(idx)}
                style={{
                  padding: '0.7rem 0.85rem',
                  borderRadius: 'var(--radius)',
                  backgroundColor: active ? 'var(--accent)' : 'var(--surface-2)',
                  color: active ? 'var(--accent-ink)' : 'var(--ink)',
                  border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                }}
              >
                <span className="hud-label" style={{ fontSize: '10px', opacity: 0.85 }}>
                  [{track.index}] · {track.duration}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.88rem' }}>
                  {track.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
