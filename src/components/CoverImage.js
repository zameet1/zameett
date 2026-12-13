import Image from "next/image";
import imageSources from "@/generated/image-sources.json";

function srcSetFor(variants = []) {
  return variants.map(([width, src]) => `${src} ${width}w`).join(", ");
}

export default function CoverImage({
  src,
  alt,
  objectPosition,
  objectFit = "cover",
  sizes = "100vw",
  priority = false,
  preload = false,
  fill = true,
  width,
  height,
  className,
  pictureClassName,
  style,
  draggable,
}) {
  const sourceSets = typeof src === "string" ? imageSources[src.split("?")[0]] : null;
  const avifSrcSet = srcSetFor(sourceSets?.avif);
  const webpSrcSet = srcSetFor(sourceSets?.webp);
  const dimensionProps = fill ? { fill: true } : { width, height };
  const highPriority = priority || preload;
  // Preloading the unoptimized fallback would compete with the format selected by <picture>.
  // High fetch priority applies to the selected AVIF/WebP candidate without a duplicate request.
  const loadingProps = {
    loading: highPriority ? "eager" : "lazy",
    fetchPriority: highPriority ? "high" : "auto",
  };
  const imageStyle = fill
    ? { objectFit, objectPosition: objectPosition || "center", ...style }
    : {
        width: "100%",
        height: "auto",
        objectFit,
        objectPosition: objectPosition || "center",
        ...style,
      };

  return (
    <picture className={pictureClassName}>
      {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <Image
        src={src}
        alt={alt}
        {...dimensionProps}
        sizes={sizes}
        unoptimized
        {...loadingProps}
        decoding="async"
        className={className}
        draggable={draggable}
        style={imageStyle}
      />
    </picture>
  );
}
