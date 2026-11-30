import type { ReactNode } from 'react';

/** Centered error block (text + optional action button), 16px gap */
function ErrorContent({ children }: { children: ReactNode }) {
  return <div className="ErrorContent">{children}</div>;
}

export default ErrorContent;
