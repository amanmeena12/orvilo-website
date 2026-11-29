import React, { useState } from 'react';
import { playSpatialClick } from '../hooks/useSpatialMotion';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon } from './Icons';

interface SmartRouterProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
  compact?: boolean;
}

interface RouteMatch {
  path: string;
  label: string;
}

function matchPromptToRoute(raw: string): RouteMatch {
  const q = raw.trim().toLowerCase();

  if (/\b(vibeshield|security|secret|vuln|scan|mcp|audit|codebase)\b/.test(q)) {
    return { path: '/products/vibeshield-ai', label: 'VIBESHIELD AI [PREVIEW]' };
  }
  if (/\b(krishi|agri|farm|farmer|fertilizer|pesticide|seed|khata|billing|shop|gst|munim)\b/.test(q)) {
    return { path: '/products/krishimitra', label: 'KRISHIMITRA [LIVE APPLICATION]' };
  }
  if (/\b(vidyazen|school|campus|college|student|attendance|fee|institution)\b/.test(q)) {
    return { path: '/products/vidyazen', label: 'VIDYAZEN ERP [LIVE APPLICATION]' };
  }
  if (/\b(interview|candidate|hire|assessment|question)\b/.test(q)) {
    return { path: '/products/ai-interviewer', label: 'AI INTERVIEWER [GITHUB PROJECT]' };
  }
  if (/\b(erp|saas|inventory|invoice|pos|management|custom software)\b/.test(q)) {
    const subj = encodeURIComponent('Business management software');
    const msg = encodeURIComponent(raw.trim());
    return {
      path: `/contact?subject=${subj}&message=${msg}`,
      label: 'CONTACT — BUSINESS SOFTWARE',
    };
  }
  if (/\b(ai|plugin|tool|automation|workflow|agent|llm|bot)\b/.test(q)) {
    const subj = encodeURIComponent('AI tools / plugins / automation');
    const msg = encodeURIComponent(raw.trim());
    return {
      path: `/contact?subject=${subj}&message=${msg}`,
      label: 'CONTACT — AI TOOLS & AUTOMATION',
    };
  }
  if (/\b(animation|video|2d|3d|promo|explainer|reel|motion|creative)\b/.test(q)) {
    const subj = encodeURIComponent('Animation & video');
    const msg = encodeURIComponent(raw.trim());
    return {
      path: `/contact?subject=${subj}&message=${msg}`,
      label: 'CONTACT — ANIMATION & VIDEO',
    };
  }

  const subj = encodeURIComponent('General inquiry');
  const msg = encodeURIComponent(raw.trim());
  return {
    path: `/contact?subject=${subj}&message=${msg}`,
    label: 'CONTACT STUDIO',
  };
}

/**
 * Deterministic Client-Side Smart Router:
 * Routes keyword queries to the matching product/service page or prefills Contact.
 * Clearly labelled "SMART ROUTER — not a chatbot"; sends zero external API calls.
 */
export const SmartRouter: React.FC<SmartRouterProps> = ({ onNavigate, compact = false }) => {
  const { soundEnabled } = useTheme();
  const [query, setQuery] = useState('');
  const [lastTarget, setLastTarget] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    playSpatialClick(soundEnabled, 660);
    const match = matchPromptToRoute(query);
    setLastTarget(match.label);
    onNavigate(match.path, e.currentTarget);
  };

  return (
    <div style={{ width: '100%', maxWidth: compact ? 520 : 660 }}>
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Ask ORVILO smart router"
        className="os-panel"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.45rem 0.45rem 0.45rem 0.95rem',
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--line-strong)',
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Describe what you need to route to a product or contact form"
          placeholder="Describe what you need... (e.g., billing software for my shop)"
          style={{
            flex: 1,
            minWidth: 0,
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--ink)',
            fontSize: '0.95rem',
          }}
        />
        <button
          type="submit"
          data-cursor="OPEN"
          className="os-btn os-btn--primary os-btn--compact"
          style={{ flexShrink: 0 }}
        >
          <span>Route</span>
          <span className="os-btn__arrow">
            <ArrowRightIcon size={12} />
          </span>
        </button>
      </form>

      <div
        className="hud-label"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginTop: '0.45rem',
          color: 'var(--muted)',
          fontSize: '10.5px',
        }}
      >
        <span>SMART ROUTER — NOT A CHATBOT · CLIENT-SIDE KEYWORD NAVIGATION ONLY</span>
        {lastTarget && <span style={{ color: 'var(--accent-text)' }}>TARGET: {lastTarget}</span>}
      </div>
    </div>
  );
};
