import { useState } from 'react';

const DEFAULT_GRADIENT =
  'linear-gradient(135deg, var(--color-primary-dark), var(--color-secondary))';

/**
 * <img> that never breaks layout: if the image fails to load, a
 * gradient placeholder (pass your own via `gradient`) is shown instead.
 */
export default function Img({ src, alt, gradient = DEFAULT_GRADIENT, className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`imgWrap ${className}`}>
      <div className="imgFallback" style={{ background: gradient }} aria-hidden="true" />
      {!failed && (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
