import React, { useEffect, useMemo, useRef, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { THEMES, ThemeId } from '../data/themes';
import { playSpatialClick } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon, CheckIcon, CloseIcon, CopyIcon, ExternalLinkIcon, SearchIcon } from './Icons';

interface PaletteAction {
  id: string;
  group: 'ROUTE' | 'PRODUCT' | 'SERVICE' | 'ACTION' | 'THEME';
  title: string;
  subtitle: string;
  keywords: string;
  externalUrl?: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onNavigate }) => {
  const { setTheme, soundEnabled } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const list: PaletteAction[] = [];

    siteContent.navigation.forEach((nav) => {
      list.push({
        id: `nav-${nav.path}`,
        group: 'ROUTE',
        title: nav.label,
        subtitle: `Navigate to ${nav.path}`,
        keywords: `${nav.label} ${nav.path} route page`,
        run: () => {
          onClose();
          onNavigate(nav.path);
        },
      });
    });

    siteContent.products.forEach((p) => {
      list.push({
        id: `prod-${p.id}`,
        group: 'PRODUCT',
        title: `${p.name} — ${p.status}`,
        subtitle: p.category,
        keywords: `${p.name} ${p.category} ${p.tagline} ${p.features.join(' ')}`,
        run: () => {
          onClose();
          onNavigate(`/products/${p.slug}`);
        },
      });
      list.push({
        id: `gh-${p.id}`,
        group: 'ACTION',
        title: `Open ${p.name} on GitHub`,
        subtitle: p.secondaryCTA.url,
        keywords: `github source repository ${p.name}`,
        externalUrl: p.secondaryCTA.url,
        run: () => {
          window.open(p.secondaryCTA.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      });
    });

    siteContent.services.forEach((orbit) => {
      orbit.services.forEach((srv) => {
        list.push({
          id: `srv-${srv.id}`,
          group: 'SERVICE',
          title: `[${srv.number}] ${srv.title}`,
          subtitle: `${orbit.shortTitle} · Pre-fill inquiry`,
          keywords: `${srv.title} ${srv.description} ${srv.bullets.join(' ')} ${orbit.shortTitle}`,
          run: () => {
            onClose();
            onNavigate(`/contact?subject=${encodeURIComponent(srv.contactSubject)}`);
          },
        });
      });
    });

    list.push({
      id: 'copy-official',
      group: 'ACTION',
      title: `Copy official email (${siteContent.brand.officialEmail})`,
      subtitle: 'General inquiries clipboard copy',
      keywords: 'copy email official contact orvilo mail',
      run: async () => {
        try {
          await navigator.clipboard.writeText(siteContent.brand.officialEmail);
          setCopiedMsg('Official email copied');
          window.setTimeout(() => setCopiedMsg(null), 1800);
        } catch {
          window.location.href = `mailto:${siteContent.brand.officialEmail}`;
        }
      },
    });

    list.push({
      id: 'copy-owner',
      group: 'ACTION',
      title: `Copy founder email (${siteContent.brand.ownerEmail})`,
      subtitle: `${siteContent.brand.founder.name} — ${siteContent.brand.founder.role}`,
      keywords: 'copy founder owner email aman meena contact',
      run: async () => {
        try {
          await navigator.clipboard.writeText(siteContent.brand.ownerEmail);
          setCopiedMsg('Founder email copied');
          window.setTimeout(() => setCopiedMsg(null), 1800);
        } catch {
          window.location.href = `mailto:${siteContent.brand.ownerEmail}`;
        }
      },
    });

    THEMES.forEach((t) => {
      list.push({
        id: `theme-${t.id}`,
        group: 'THEME',
        title: `Switch workspace theme: ${t.label}`,
        subtitle: t.title,
        keywords: `theme color dark light ${t.label} ${t.id}`,
        run: () => {
          setTheme(t.id as ThemeId);
          onClose();
        },
      });
    });

    return list;
  }, [onClose, onNavigate, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 12);
    const terms = q.split(/\s+/);
    return actions
      .filter((a) => {
        const hay = `${a.title} ${a.subtitle} ${a.keywords} ${a.group}`.toLowerCase();
        return terms.every((term) => hay.includes(term));
      })
      .slice(0, 14);
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      playSpatialClick(soundEnabled, 620);
      filtered[activeIndex].run();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-palette)',
        backgroundColor: 'rgba(0, 0, 0, 0.72)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: 'clamp(4rem, 12vh, 8rem)',
        paddingInline: '1rem',
      }}
    >
      <div
        className="os-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 640,
          backgroundColor: 'var(--bg)',
          border: '1px solid var(--line-strong)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.9rem 1.1rem',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <SearchIcon size={16} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="os-palette-listbox"
            aria-activedescendant={filtered[activeIndex] ? `pal-opt-${filtered[activeIndex].id}` : undefined}
            aria-label="Jump to route, product, service, or action"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, product, service, theme, or copy email..."
            style={{
              width: '100%',
              backgroundColor: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--ink)',
              fontSize: '0.98rem',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="hud-label"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.28rem 0.55rem',
              borderRadius: 'var(--radius)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--line-strong)',
              color: 'var(--muted)',
              cursor: 'pointer',
            }}
          >
            <CloseIcon size={12} />
            <span>ESC</span>
          </button>
        </div>

        <ul
          id="os-palette-listbox"
          role="listbox"
          style={{
            listStyle: 'none',
            margin: 0,
            padding: '0.45rem',
            maxHeight: 360,
            overflowY: 'auto',
          }}
        >
          {filtered.length === 0 && (
            <li className="hud-label" style={{ padding: '1.5rem 1rem', color: 'var(--muted)', textAlign: 'center' }}>
              No matching commands found. Try &quot;VibeShield&quot;, &quot;ERP&quot;, &quot;Solar&quot;, or &quot;Contact&quot;.
            </li>
          )}

          {filtered.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <li
                key={item.id}
                id={`pal-opt-${item.id}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  playSpatialClick(soundEnabled, 620);
                  item.run();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                  padding: '0.68rem 0.85rem',
                  borderRadius: 'var(--radius)',
                  backgroundColor: selected ? 'var(--surface-2)' : 'transparent',
                  border: selected ? '1px solid var(--accent)' : '1px solid transparent',
                  cursor: 'pointer',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span
                      className="hud-label"
                      style={{
                        fontSize: '10px',
                        padding: '0.12rem 0.4rem',
                        borderRadius: 'var(--radius)',
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--line)',
                        color: 'var(--accent-text)',
                      }}
                    >
                      {item.group}
                    </span>
                    <span style={{ fontWeight: 500, color: 'var(--ink)', fontSize: '0.94rem' }}>{item.title}</span>
                  </div>
                  <div className="hud-label" style={{ color: 'var(--muted)', fontSize: '10.5px', marginTop: '0.18rem' }}>
                    {item.subtitle}
                  </div>
                </div>

                <span style={{ color: 'var(--muted)', flexShrink: 0 }}>
                  {item.id.startsWith('copy-') ? (
                    <CopyIcon size={13} />
                  ) : item.externalUrl ? (
                    <ExternalLinkIcon size={13} />
                  ) : (
                    <ArrowRightIcon size={13} />
                  )}
                </span>
              </li>
            );
          })}
        </ul>

        <div
          className="hud-label"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.55rem 1rem',
            borderTop: '1px solid var(--line)',
            backgroundColor: 'var(--surface)',
            color: 'var(--muted)',
            fontSize: '10px',
          }}
        >
          <span>LOCAL COMMAND NAVIGATOR — KEYBOARD: ↑↓ ENTER ESC</span>
          {copiedMsg && (
            <span style={{ color: 'var(--accent-text)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <CheckIcon size={11} />
              <span>{copiedMsg}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
