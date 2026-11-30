export interface StandaloneDiagramProps {
  src: string;
  alt?: string;
  aspectRatio?: number;
}

/** A single diagram image (reference `Yh`), e.g. the Verify plug-in graphic. */
function StandaloneDiagram({ src, alt = '', aspectRatio }: StandaloneDiagramProps) {
  return (
    <img
      className="StandaloneDiagram"
      src={src}
      alt={alt}
      {...(aspectRatio !== undefined
        ? { style: { aspectRatio } }
        : {})}
    />
  );
}

export default StandaloneDiagram;
