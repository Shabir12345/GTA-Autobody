import React from 'react';
import { IMAGES, type ImageName } from '../generated/images';

interface PictureProps {
  name: ImageName;
  alt: string;
  className?: string;
  /**
   * Set only on the hero. Skips lazy loading and raises fetch priority so the
   * LCP image is requested in the first wave instead of after the bundle.
   */
  priority?: boolean;
  sizes?: string;
}

/**
 * Serves AVIF with a WebP fallback and always emits intrinsic width/height so
 * the browser reserves layout space (no CLS). Dimensions come from the
 * generated manifest, so they match the files on disk.
 *
 * `display: contents` on the <picture> keeps it out of the layout entirely,
 * letting the parent position the <img> exactly as a bare <img> would be.
 */
export const Picture: React.FC<PictureProps> = ({
  name,
  alt,
  className,
  priority = false,
  sizes,
}) => {
  const { width, height } = IMAGES[name];

  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/avif" srcSet={`/images/${name}.avif`} sizes={sizes} />
      <source type="image/webp" srcSet={`/images/${name}.webp`} sizes={sizes} />
      <img
        src={`/images/${name}.webp`}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
};
