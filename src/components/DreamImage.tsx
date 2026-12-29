import { useState } from 'react';
import { MoonStar } from 'lucide-react';

interface DreamImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function DreamImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: DreamImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#211A3A] via-[#120D22] to-[#4A1029]/70 text-[#FFF5EB]/80 p-6 text-center ${className}`}
      >
        <MoonStar className="w-7 h-7 text-[#D6B477] mb-3 opacity-80" strokeWidth={1.4} />
        {fallbackTitle && (
          <span className="font-display text-lg tracking-wide text-[#FFF5EB]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
