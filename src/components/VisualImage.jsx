import { useState } from 'react';

export default function VisualImage({ src, alt, className = '', fallbackClass = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#e9e3ff] via-[#edf5ff] to-[#fff0ea] ${fallbackClass} ${className}`}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
