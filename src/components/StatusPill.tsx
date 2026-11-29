import React from 'react';
import { ProductStatus } from '../data/siteContent';

const STATUS_STYLE: Record<ProductStatus, { dot: string; bg: string; label: string }> = {
  'LIVE APPLICATION': {
    dot: 'var(--status-live)',
    bg: 'var(--status-live-bg)',
    label: 'Status: Live Application',
  },
  PREVIEW: {
    dot: 'var(--status-preview)',
    bg: 'var(--status-preview-bg)',
    label: 'Status: Preview',
  },
  'GITHUB PROJECT': {
    dot: 'var(--status-github)',
    bg: 'var(--status-github-bg)',
    label: 'Status: GitHub Project',
  },
};

export const StatusPill: React.FC<{ status: ProductStatus }> = ({ status }) => {
  const cfg = STATUS_STYLE[status];
  return (
    <span
      className="hud-label"
      aria-label={cfg.label}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: '0.28rem 0.62rem',
        borderRadius: 'var(--radius)',
        backgroundColor: cfg.bg,
        border: `1px solid ${cfg.dot}`,
        color: 'var(--ink)',
        fontWeight: 600,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          backgroundColor: cfg.dot,
          flexShrink: 0,
        }}
      />
      <span>{status}</span>
    </span>
  );
};
