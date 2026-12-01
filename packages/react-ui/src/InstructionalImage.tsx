import type { ReactNode } from 'react';

export interface InstructionalImageProps {
  src: string;
  alt?: string;
  aspectRatio?: number;
  /**
   * Rendered below the image, separated (e.g. a Tip). When present, the
   * image's bottom corners shrink to 6px to match the children's top corners.
   */
  children?: ReactNode;
}

/**
 * A rounded diagram card (reference `StandaloneDiagram`), e.g. the Verify
 * plug-in graphic.
 */
function InstructionalImage({
  src,
  alt = '',
  aspectRatio,
  children,
}: InstructionalImageProps) {
  return (
    <div className={children ? 'InstructionalImage WithChildren' : 'InstructionalImage'}>
      <img
        src={src}
        alt={alt}
        {...(aspectRatio !== undefined
          ? { style: { aspectRatio } }
          : {})}
      />
      {children}
    </div>
  );
}

export default InstructionalImage;
