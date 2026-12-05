import { useRef } from 'react';
import { useTilt } from '../../hooks/useMotion.js';

/**
 * Presents a real screenshot inside a minimal browser frame.
 * If `altImage` is given, a second real screen slides in on hover.
 */
export default function BrowserMockup({ href, url, image, altImage, alt, label }) {
  const ref = useRef(null);
  useTilt(ref, 3);

  return (
    <a ref={ref} className={`browser${altImage ? ' has-alt' : ''}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <span className="browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="browser__url" dir="ltr">
          {url}
        </span>
      </span>
      <span className="browser__view">
        <img src={image.src} width={image.w} height={image.h} loading="lazy" decoding="async" alt={alt} />
        {altImage && (
          <img className="browser__alt" src={altImage.src} width={altImage.w} height={altImage.h} loading="lazy" decoding="async" alt="" aria-hidden="true" />
        )}
        <span className="browser__glare" aria-hidden="true" />
      </span>
    </a>
  );
}
