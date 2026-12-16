import React, { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  isAvatar?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'favorite',
  isAvatar = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-secondary-container/40 text-light-primary ${className}`}
      >
        <span
          className={`material-symbols-outlined ${isAvatar ? 'text-title-md' : 'text-3xl mb-1'}`}
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        {!isAvatar && fallbackLabel && (
          <span className="font-label text-label-sm text-light-on-surface-variant px-3 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
