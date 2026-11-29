import React, { useState } from 'react';
import { THEMES, ThemeId } from '../data/themes';
import { useTheme } from '../hooks/useTheme';

interface ThemeChipsProps {
  compact?: boolean;
}

/**
 * Spatial OS Top-Right Theme Switcher:
 * Three 28px round split chips (32px on coarse/touch) for VOID, CHROME, and SOLAR.
 * Keyboard arrow-key navigation + live WebGL + DOM radial re-lighting.
 */
export const ThemeChips: React.FC<ThemeChipsProps> = ({ compact = false }) => {
  const { theme, setTheme } = useTheme();
  const [hovered, setHovered] = useState<ThemeId | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = THEMES[(idx + 1) % THEMES.length];
      setTheme(next.id, e.currentTarget);
      document.getElementById(`theme-chip-${next.id}`)?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = THEMES[(idx - 1 + THEMES.length) % THEMES.length];
      setTheme(prev.id, e.currentTarget);
      document.getElementById(`theme-chip-${prev.id}`)?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Workspace theme"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '0.45rem' : '0.5rem',
        padding: '0.25rem 0.45rem',
        borderRadius: '999px',
        backgroundColor: 'var(--surface)',
        border: '1px solid var(--line-strong)',
      }}
    >
      {THEMES.map((item, idx) => {
        const active = theme === item.id;
        const showTip = hovered === item.id;
        return (
          <div key={item.id} style={{ position: 'relative', display: 'inline-flex' }}>
            <button
              id={`theme-chip-${item.id}`}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${item.label} theme (${item.title})`}
              onClick={(e) => setTheme(item.id, e.currentTarget)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(item.id)}
              onBlur={() => setHovered(null)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              data-cursor="VIEW"
              className={`spatial-chip ${active ? 'is-active' : ''}`}
              style={{
                background: `linear-gradient(135deg, ${item.bgHex} 50%, ${item.accentHex} 50%)`,
              }}
            />

            {showTip && (
              <span
                role="tooltip"
                className="hud-label"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 9px)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: 'var(--surface-2)',
                  color: 'var(--ink)',
                  border: '1px solid var(--line-strong)',
                  padding: '0.2rem 0.5rem',
                  borderRadius: 'var(--radius)',
                  fontSize: '10.5px',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  zIndex: 90,
                }}
              >
                {item.label}
              </span>
            )}
          </div>
        );
      })}

      <style>{`
        .spatial-chip {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1px solid var(--line-strong);
          padding: 0;
          cursor: pointer;
          position: relative;
          transition: transform 0.22s var(--ease-expo), box-shadow 0.22s ease;
        }
        @media (pointer: coarse) {
          .spatial-chip {
            width: 32px;
            height: 32px;
          }
        }
        .spatial-chip:hover {
          transform: scale(1.08);
        }
        .spatial-chip.is-active {
          box-shadow: 0 0 0 2px var(--bg), 0 0 0 3.5px var(--accent);
        }
      `}</style>
    </div>
  );
};
