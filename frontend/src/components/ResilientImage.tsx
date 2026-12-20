import { useState, type CSSProperties } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
}

/** An <img> that falls back to a labelled placeholder if the file is missing. */
export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  fallbackLabel,
  loading = 'lazy',
  width,
  height,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`flex flex-col items-center justify-center gap-2 bg-paper text-ink-soft p-4 text-center ${className}`}
      >
        <Package className="w-7 h-7 opacity-60" aria-hidden="true" />
        {fallbackLabel && <span className="text-xs opacity-80">{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      width={width}
      height={height}
      style={style}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
