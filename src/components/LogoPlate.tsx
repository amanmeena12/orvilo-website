import React from 'react';

interface LogoPlateProps {
  src: string;
  alt: string;
  wordmark?: string;
  height?: number;
  width?: number;
  compact?: boolean;
}

/**
 * Neutral protective plate so authentic brand and product logos render
 * unaltered (never recoloured, filtered, or distorted) across Void, Chrome, and Solar.
 */
export const LogoPlate: React.FC<LogoPlateProps> = ({
  src,
  alt,
  wordmark,
  height = 44,
  width,
  compact = false,
}) => (
  <span
    className="logo-plate"
    style={{
      padding: compact ? '0.32rem 0.6rem' : '0.55rem 0.9rem',
      gap: '0.5rem',
    }}
  >
    <img
      src={src}
      alt={alt}
      height={height}
      width={width}
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
      }}
    />
    {wordmark && (
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: compact ? '0.88rem' : '1.05rem',
          letterSpacing: '-0.02em',
          color: 'var(--logo-ink)',
        }}
      >
        {wordmark}
      </span>
    )}
  </span>
);
