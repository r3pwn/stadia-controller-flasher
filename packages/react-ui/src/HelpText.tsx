import type { ReactNode } from 'react';

export interface HelpTextProps {
  children: ReactNode;
}

/** Small light-gray helper text (reference `DialogHelpText`). */
function HelpText({ children }: HelpTextProps) {
  return <div className="DialogHelpText">{children}</div>;
}

export default HelpText;
