/* eslint-disable @next/next/no-img-element */
import { img, srcSet } from "@/lib/utils";

/**
 * Lightweight responsive image for CDN-hosted photos (Unsplash/Pexels).
 * Static export can't use Next's image optimiser, so the CDN does the resizing.
 */
export function Img({
  src,
  alt,
  width = 800,
  ratio,
  sizes = "100vw",
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  width?: number;
  /** height / width, e.g. 1.25 for 4:5 portrait */
  ratio?: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const widths = [360, 540, 720, 960, 1280, 1600].filter((w) => w <= width * 2);
  return (
    <img
      src={img(src, width, ratio ? Math.round(width * ratio) : undefined)}
      srcSet={srcSet(src, widths, ratio)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
