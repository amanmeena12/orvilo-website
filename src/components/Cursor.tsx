import React, { useEffect, useRef, useState } from 'react';
import { spatialState } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';

/**
 * Spatial OS Precision Crosshair Reticle + Soft Adaptive Spotlight Cone
 * Desktop fine-pointer only; automatically disabled on touch devices and reduced-motion.
 */
export const Cursor: React.FC = () => {
  const { reduceMotion } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [lockedLabel, setLockedLabel] = useState<string>('');
  const [locked, setLocked] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -120, y: -120, tx: -120, ty: -120 });

  useEffect(() => {
    if (reduceMotion || typeof window === 'undefined') {
      setEnabled(false);
      document.documentElement.classList.remove('has-spatial-cursor');
      return;
    }

    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (coarse) {
      setEnabled(false);
      document.documentElement.classList.remove('has-spatial-cursor');
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('has-spatial-cursor');

    const onMove = (e: MouseEvent) => {
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;
      setVisible(true);

      document.documentElement.style.setProperty('--spot-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--spot-y', `${e.clientY}px`);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        'a, button, [data-cursor], input, textarea, select'
      );
      if (target) {
        setLocked(true);
        const explicit = target.getAttribute('data-cursor');
        if (explicit) {
          setLockedLabel(explicit);
        } else if (target.tagName === 'A' && target.getAttribute('target') === '_blank') {
          setLockedLabel('OPEN');
        } else if (target.tagName === 'A' || target.tagName === 'BUTTON') {
          setLockedLabel('VIEW');
        } else {
          setLockedLabel('');
        }
      } else {
        setLocked(false);
        setLockedLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let raf = 0;
    const render = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.24;
      p.y += (p.ty - p.y) * 0.24;
      spatialState.mouseX = p.x;
      spatialState.mouseY = p.y;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x - 12}px, ${p.y - 12}px, 0)`;
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('has-spatial-cursor');
    };
  }, [reduceMotion]);

  if (!enabled) return null;

  return (
    <>
      <div className="spatial-spotlight" aria-hidden="true" />
      <div
        ref={cursorRef}
        className="spatial-cursor"
        aria-hidden="true"
        style={{
          opacity: visible ? 1 : 0,
          width: 24,
          height: 24,
          transition: 'opacity 0.2s ease',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="0" x2="12" y2={locked ? '7' : '9'} stroke="currentColor" strokeWidth="1" />
          <line x1="12" y1={locked ? '17' : '15'} x2="12" y2="24" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="12" x2={locked ? '7' : '9'} y2="12" stroke="currentColor" strokeWidth="1" />
          <line x1={locked ? '17' : '15'} y1="12" x2="24" y2="12" stroke="currentColor" strokeWidth="1" />
          <circle cx="12" cy="12" r={locked ? '1.8' : '1.4'} fill="currentColor" />
          {locked && (
            <>
              <path d="M2 6V2h4M18 2h4v4M22 18v4h-4M6 22H2v-4" stroke="currentColor" strokeWidth="1.2" />
            </>
          )}
        </svg>

        {lockedLabel && (
          <span
            className="hud-label"
            style={{
              position: 'absolute',
              left: 28,
              top: 4,
              fontSize: '10px',
              whiteSpace: 'nowrap',
              color: '#FFFFFF',
            }}
          >
            {lockedLabel}
          </span>
        )}
      </div>
    </>
  );
};
