import { useState } from 'react';
import { User, Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'portrait' | 'workspace';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'portrait',
  fallbackLabel
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1F3F6] via-[#E9ECF1] to-[#DFE4EC] text-[#4E5462] px-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-[#111318]">
          {fallbackVariant === 'portrait' ? (
            <User className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Layers className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        {fallbackLabel && (
          <p className="font-display text-base font-semibold tracking-tight text-[#111318]">
            {fallbackLabel}
          </p>
        )}
        <p className="mt-1 text-xs text-[#5C6372]">
          {fallbackVariant === 'portrait' ? 'Portrait photograph' : 'Workspace view'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
