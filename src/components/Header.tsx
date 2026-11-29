import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { siteContent } from '../data/siteContent';
import { playSpatialClick, spatialState } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon, CloseIcon, MenuIcon, SearchIcon } from './Icons';
import { LogoPlate } from './LogoPlate';
import { ThemeChips } from './ThemeChips';

interface HeaderProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
  onOpenPalette: () => void;
}

/**
 * Spatial OS Top Header:
 * Left = Real ORVILO logo plate; Centre = Routes + Command Palette trigger (⌘K);
 * Right = Theme Chips (at >=360px, inside mobile menu below 360px) + [Contact] CTA.
 * Hides on scroll down, returns on scroll up. No glassmorphism blur.
 */
export const Header: React.FC<HeaderProps> = ({ onNavigate, onOpenPalette }) => {
  const { pathname } = useLocation();
  const { soundEnabled } = useTheme();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = 0;
    let raf = 0;
    const onFrame = () => {
      const y = spatialState.scrollY || window.scrollY;
      if (y > 140 && y > lastY + 8 && !menuOpen) {
        setHidden(true);
      } else if (y < lastY - 8 || y < 80) {
        setHidden(false);
      }
      lastY = y;
      raf = requestAnimationFrame(onFrame);
    };
    raf = requestAnimationFrame(onFrame);
    return () => cancelAnimationFrame(raf);
  }, [menuOpen]);

  const handleNavClick = (path: string, el?: HTMLElement | null) => {
    playSpatialClick(soundEnabled, 520);
    setMenuOpen(false);
    onNavigate(path, el);
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 28,
          left: 'clamp(16px, 2.5vw, 32px)',
          right: 'clamp(16px, 2.5vw, 32px)',
          zIndex: 'var(--z-header)',
          transform: hidden ? 'translateY(-130%)' : 'translateY(0)',
          transition: 'transform 0.35s var(--ease-expo)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            padding: '0.45rem 0.75rem',
            borderRadius: 'var(--radius)',
            backgroundColor: 'var(--header-bg)',
            border: '1px solid var(--line)',
            pointerEvents: 'auto',
          }}
        >
          {/* Left: Authentic ORVILO Logo */}
          <a
            href="/"
            aria-label="ORVILO Home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/', e.currentTarget);
            }}
            data-cursor="HOME"
          >
            <LogoPlate
              src="/assets/logos/orvilo-mark.png"
              alt="ORVILO emblem"
              wordmark="ORVILO"
              height={24}
              compact
            />
          </a>

          {/* Centre: Desktop Navigation + ⌘K Command Palette Trigger */}
          <nav
            aria-label="Primary navigation"
            className="os-desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            {siteContent.navigation.map((item) => {
              const active =
                item.path === '/'
                  ? pathname === '/'
                  : pathname === item.path || pathname.startsWith(`${item.path}/`);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path, e.currentTarget);
                  }}
                  className="hud-label"
                  data-cursor="OPEN"
                  style={{
                    padding: '0.45rem 0.7rem',
                    borderRadius: 'var(--radius)',
                    color: active ? 'var(--accent-ink)' : 'var(--ink)',
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    fontWeight: active ? 700 : 500,
                    transition: 'background-color 0.2s ease, color 0.2s ease',
                  }}
                >
                  {item.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => {
                playSpatialClick(soundEnabled, 660);
                onOpenPalette();
              }}
              aria-label="Open command palette (Ctrl+K or Cmd+K)"
              data-cursor="SEARCH"
              className="hud-label"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginLeft: '0.35rem',
                padding: '0.4rem 0.65rem',
                borderRadius: 'var(--radius)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line-strong)',
                color: 'var(--muted)',
                cursor: 'pointer',
              }}
            >
              <SearchIcon size={12} />
              <span>Search / ⌘K</span>
            </button>
          </nav>

          {/* Right: ThemeChips + [Contact] CTA + Mobile triggers */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <div className="os-chips-header">
              <ThemeChips />
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/contact', e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--primary os-btn--compact os-header-cta"
            >
              <span>Contact</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={12} />
              </span>
            </a>

            <button
              type="button"
              className="os-mobile-search-btn"
              onClick={() => {
                playSpatialClick(soundEnabled, 660);
                onOpenPalette();
              }}
              aria-label="Open command palette"
              style={{
                display: 'none',
                minWidth: 38,
                minHeight: 38,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line-strong)',
                color: 'var(--ink)',
                cursor: 'pointer',
              }}
            >
              <SearchIcon size={14} />
            </button>

            <button
              type="button"
              className="os-mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="os-mobile-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => {
                playSpatialClick(soundEnabled, 520);
                setMenuOpen((o) => !o);
              }}
              style={{
                display: 'none',
                minWidth: 38,
                minHeight: 38,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line-strong)',
                color: 'var(--ink)',
                cursor: 'pointer',
              }}
            >
              {menuOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="os-mobile-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'var(--z-palette)',
            backgroundColor: 'var(--bg)',
            padding: '5.5rem 1.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span className="hud-label" style={{ color: 'var(--muted)' }}>
                SYSTEM NAVIGATION // ROUTE SELECT
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="os-btn os-btn--outline os-btn--compact"
                aria-label="Close navigation menu"
              >
                <CloseIcon size={14} />
                <span>Close</span>
              </button>
            </div>

            <div className="os-chips-drawer" style={{ marginBottom: '1.5rem' }}>
              <ThemeChips />
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {siteContent.navigation.map((item) => {
                const active = pathname === item.path;
                return (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.path, e.currentTarget);
                      }}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem 1.1rem',
                        borderRadius: 'var(--radius)',
                        backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                        color: active ? 'var(--accent-ink)' : 'var(--ink)',
                        border: '1px solid var(--line-strong)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        fontSize: '1.1rem',
                      }}
                    >
                      <span>{item.label}</span>
                      <span className="hud-label">[{item.code}]</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="hud-label" style={{ color: 'var(--muted)', paddingTop: '1.5rem', borderTop: '1px solid var(--line)' }}>
            {siteContent.brand.officialEmail} · {siteContent.brand.location}
          </div>
        </div>
      )}

      <style>{`
        .os-chips-drawer {
          display: none;
        }
        @media (max-width: 1023px) {
          .os-desktop-nav,
          .os-header-cta {
            display: none !important;
          }
          .os-mobile-search-btn,
          .os-mobile-menu-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 359px) {
          .os-chips-header {
            display: none !important;
          }
          .os-chips-drawer {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};
