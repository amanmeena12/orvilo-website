import React from 'react';

interface DiveTransitionProps {
  active: boolean;
}

/**
 * Spatial "Dive" Route Transition Overlay:
 * Coordinates with the 3D Field FOV & chromatic aberration impulse over ~0.7s.
 */
export const DiveTransition: React.FC<DiveTransitionProps> = ({ active }) => (
  <div
    aria-hidden="true"
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: 'var(--z-curtain)',
      pointerEvents: active ? 'auto' : 'none',
      backgroundColor: 'var(--bg)',
      opacity: active ? 0.94 : 0,
      clipPath: active ? 'inset(0% 0% 0% 0%)' : 'inset(50% 0% 50% 0%)',
      transition: 'opacity 0.25s ease, clip-path 0.38s var(--ease-cinematic)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <div
      className="hud-label"
      style={{
        color: 'var(--accent-text)',
        letterSpacing: '0.22em',
      }}
    >
      ORVILO // DIVING TO STATION
    </div>
  </div>
);
