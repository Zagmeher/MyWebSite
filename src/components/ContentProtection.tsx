'use client';

import { useEffect } from 'react';

export default function ContentProtection({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Blocca il tasto destro
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Blocca le scorciatoie da tastiera per salvare, stampare, ispeziona elemento
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+S (salva), Ctrl+P (stampa), Ctrl+U (visualizza sorgente)
      if (e.ctrlKey && (e.key === 's' || e.key === 'S' || e.key === 'p' || e.key === 'P' || e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+I o F12 (strumenti sviluppatore)
      if ((e.ctrlKey && e.shiftKey && (e.key === 'i' || e.key === 'I')) || e.key === 'F12') {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+C (ispeziona elemento)
      if (e.ctrlKey && e.shiftKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        return false;
      }
    };

    // Blocca il drag delle immagini
    const handleDragStart = (e: DragEvent) => {
      if ((e.target as HTMLElement).tagName === 'IMG') {
        e.preventDefault();
        return false;
      }
    };

    // Aggiungi gli event listeners
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('dragstart', handleDragStart);

    // Cleanup
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  return (
    <div 
      className="contents"
      onCopy={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}
