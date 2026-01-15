'use client';

import { SessionProvider } from 'next-auth/react';
import IdleTimeoutHandler from './IdleTimeoutHandler';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <IdleTimeoutHandler />
      {children}
    </SessionProvider>
  );
}
