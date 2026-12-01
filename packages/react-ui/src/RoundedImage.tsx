export interface RoundedImageProps {
  src: string;
  alt?: string;
  aspectRatio?: number;
}

/** A single rounded diagram image (reference `StandaloneDiagram`), e.g. the Verify plug-in graphic. */
function RoundedImage({ src, alt = '', aspectRatio }: RoundedImageProps) {
  return (
    <img
      className="RoundedImage"
      src={src}
      alt={alt}
      {...(aspectRatio !== undefined
        ? { style: { aspectRatio } }
        : {})}
    />
  );
}

export default RoundedImage;
