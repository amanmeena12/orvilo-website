import React, { useEffect, useState } from 'react';
import { useTheme } from '../hooks/useTheme';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//[]+-';

/**
 * HUD mono decode micro-animation: resolves characters cleanly by wall-clock time (360ms)
 * so text always finishes settling accurately even under throttled frame rates.
 */
export const DecodeText: React.FC<{
  text: string;
  className?: string;
  style?: React.CSSProperties;
  trigger?: unknown;
}> = ({ text, className = 'hud-label', style, trigger }) => {
  const { reduceMotion } = useTheme();
  const [rendered, setRendered] = useState(text);

  useEffect(() => {
    if (reduceMotion) {
      setRendered(text);
      return;
    }

    const start = performance.now();
    const duration = 340;
    let raf = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      if (ratio >= 1) {
        setRendered(text);
        return;
      }
      const settledCount = Math.floor(ratio * text.length);
      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < settledCount || ch === ' ' || ch === '/' || ch === '[' || ch === ']') {
          out += ch;
        } else {
          out += GLYPHS[(i * 7 + settledCount * 3) % GLYPHS.length];
        }
      }
      setRendered(out);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, reduceMotion, trigger]);

  return (
    <span className={className} style={style}>
      {rendered}
    </span>
  );
};
