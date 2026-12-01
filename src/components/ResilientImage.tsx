import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({src, alt, fallbackTitle, className = ''}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FDF2F6] via-[#FCE7F3] to-[#FBCFE8]/60 p-6 text-center text-[#831843] ${className}`}
      >
        <ImageOff className="mb-3 h-7 w-7 opacity-70" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-editorial text-lg font-semibold leading-snug">{fallbackTitle}</p>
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
