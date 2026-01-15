'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useSession, signOut } from 'next-auth/react';

const IDLE_TIMEOUT = 5 * 60 * 1000; // 5 minuti in millisecondi

export default function IdleTimeoutHandler() {
  const { data: session } = useSession();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const resetTimer = useCallback(() => {
    lastActivityRef.current = Date.now();
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (session) {
      timeoutRef.current = setTimeout(() => {
        // Logout per inattività
        signOut({ callbackUrl: '/?sessionExpired=true' });
      }, IDLE_TIMEOUT);
    }
  }, [session]);

  useEffect(() => {
    if (!session) return;

    // Eventi che indicano attività dell'utente
    const events = [
      'mousedown',
      'mousemove',
      'keydown',
      'scroll',
      'touchstart',
      'click',
    ];

    // Resetta il timer ad ogni attività
    const handleActivity = () => {
      resetTimer();
    };

    // Aggiungi listeners
    events.forEach((event) => {
      document.addEventListener(event, handleActivity, { passive: true });
    });

    // Avvia il timer iniziale
    resetTimer();

    // Cleanup
    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity);
      });
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [session, resetTimer]);

  // Questo componente non renderizza nulla
  return null;
}
