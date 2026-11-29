import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  DEBUG_FPS_KEY,
  REDUCE_MOTION_KEY,
  SOUND_ENABLED_KEY,
  THEMES,
  THEME_STORAGE_KEY,
  ThemeId,
} from '../data/themes';
import { playSpatialClick, usePrefersReducedMotion } from './useSpatialMotion';

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (next: ThemeId, originEl?: HTMLElement | null) => void;
  reduceMotion: boolean;
  setReduceMotion: (val: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  debugFps: boolean;
  setDebugFps: (val: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return 'void';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'void' || attr === 'chrome' || attr === 'solar') return attr;
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'void' || saved === 'chrome' || saved === 'solar') return saved;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'chrome' : 'void';
}

function syncHeadThemeMeta(themeId: ThemeId) {
  const meta = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const metaEl = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaEl) metaEl.setAttribute('content', meta.themeColorMeta);

  // Dynamic theme-aware SVG favicon + OG/meta accent
  const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="${encodeURIComponent(
    meta.bgHex
  )}"/><rect x="8" y="8" width="48" height="48" rx="6" fill="none" stroke="${encodeURIComponent(
    meta.accentHex
  )}" stroke-width="3"/><circle cx="32" cy="32" r="10" fill="${encodeURIComponent(
    meta.accentHex
  )}"/></svg>`;

  let dynFavicon = document.querySelector<HTMLLinkElement>('link[data-orvilo-dynamic-icon]');
  if (!dynFavicon) {
    dynFavicon = document.createElement('link');
    dynFavicon.rel = 'icon';
    dynFavicon.type = 'image/svg+xml';
    dynFavicon.setAttribute('data-orvilo-dynamic-icon', '1');
    document.head.appendChild(dynFavicon);
  }
  dynFavicon.href = `data:image/svg+xml,${svgIcon}`;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const osReduced = usePrefersReducedMotion();
  const [theme, setThemeState] = useState<ThemeId>(resolveInitialTheme);
  const [userReduced, setUserReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(REDUCE_MOTION_KEY) === '1';
  });
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(SOUND_ENABLED_KEY) === '1';
  });
  const [debugFps, setDebugFpsState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(DEBUG_FPS_KEY) === '1';
  });

  const reduceMotion = osReduced || userReduced;
  const [wipe, setWipe] = useState({ active: false, x: 0, y: 0, color: '#07080A' });
  const activeTransitionRef = useRef<{
    skipTransition?: () => void;
  } | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    syncHeadThemeMeta(theme);
  }, [theme]);

  useEffect(() => {
    if (reduceMotion) {
      document.documentElement.setAttribute('data-reduce-motion', '1');
    } else {
      document.documentElement.removeAttribute('data-reduce-motion');
    }
  }, [reduceMotion]);

  const setReduceMotion = useCallback((val: boolean) => {
    setUserReduced(val);
    localStorage.setItem(REDUCE_MOTION_KEY, val ? '1' : '0');
  }, []);

  const setSoundEnabled = useCallback((val: boolean) => {
    setSoundEnabledState(val);
    localStorage.setItem(SOUND_ENABLED_KEY, val ? '1' : '0');
    if (val) playSpatialClick(true, 760);
  }, []);

  const setDebugFps = useCallback((val: boolean) => {
    setDebugFpsState(val);
    localStorage.setItem(DEBUG_FPS_KEY, val ? '1' : '0');
  }, []);

  const setTheme = useCallback(
    (next: ThemeId, originEl?: HTMLElement | null) => {
      if (next === theme) return;
      if (soundEnabled) playSpatialClick(true, 620);

      const meta = THEMES.find((t) => t.id === next) || THEMES[0];
      const rect = originEl?.getBoundingClientRect();
      const x = rect ? Math.round(rect.left + rect.width / 2) : Math.round(window.innerWidth - 130);
      const y = rect ? Math.round(rect.top + rect.height / 2) : 34;

      const applySwitch = () => {
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(THEME_STORAGE_KEY, next);
        syncHeadThemeMeta(next);
        setThemeState(next);
      };

      if (reduceMotion) {
        applySwitch();
        return;
      }

      const docAny = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
          skipTransition?: () => void;
        };
      };

      if (typeof docAny.startViewTransition === 'function') {
        if (activeTransitionRef.current) {
          try {
            activeTransitionRef.current.skipTransition?.();
          } catch {
            // ignore already completed transition
          }
          activeTransitionRef.current = null;
          applySwitch();
          return;
        }
        const transition = docAny.startViewTransition(() => {
          flushSync(() => {
            applySwitch();
          });
        });
        activeTransitionRef.current = transition;
        transition.finished.finally(() => {
          if (activeTransitionRef.current === transition) {
            activeTransitionRef.current = null;
          }
        });
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(155vmax at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 800,
                easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {});
        return;
      }

      setWipe({ active: true, x, y, color: meta.bgHex });
      window.setTimeout(() => {
        applySwitch();
        window.setTimeout(() => {
          setWipe((w) => ({ ...w, active: false }));
        }, 60);
      }, 380);
    },
    [reduceMotion, soundEnabled, theme]
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        reduceMotion,
        setReduceMotion,
        soundEnabled,
        setSoundEnabled,
        debugFps,
        setDebugFps,
      }}
    >
      {children}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 'var(--z-curtain)',
          pointerEvents: 'none',
          backgroundColor: wipe.color,
          clipPath: wipe.active
            ? `circle(155vmax at ${wipe.x}px ${wipe.y}px)`
            : `circle(0px at ${wipe.x}px ${wipe.y}px)`,
          transition: reduceMotion ? 'none' : 'clip-path 0.8s cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      />
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
