import type { ReactNode } from 'react';

function WarningBanner({ children }: { children: ReactNode }) {
  return <div className="WarningBanner">{children}</div>;
}

export default WarningBanner;
