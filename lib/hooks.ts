// lib/hooks.ts
import { useState, useEffect } from 'react';

/**
 * Hydration-safe, matchMedia-based mobile detection.
 * Updates efficiently via event listeners rather than window resize.
 */
export function useIsMobile(breakpoint = 767) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint}px)`);
    
    // Set initial value
    setIsMobile(mql.matches);
    
    // Event listener for changes
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    
    if (mql.addEventListener) {
      mql.addEventListener('change', handler);
      return () => mql.removeEventListener('change', handler);
    } else {
      // Fallback for older Safari
      mql.addListener(handler);
      return () => mql.removeListener(handler);
    }
  }, [breakpoint]);

  return isMobile;
}

/**
 * Shared ref-counted scroll lock for modals and sheets.
 * Safely handles iOS Safari's quirks by using fixed positioning and restoring scroll.
 */
let modalLockCount = 0;
let originalScrollY = 0;

export function useModalLock(isOpen: boolean) {
  useEffect(() => {
    if (!isOpen) return;

    if (modalLockCount === 0) {
      originalScrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${originalScrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    }
    modalLockCount++;

    return () => {
      modalLockCount = Math.max(0, modalLockCount - 1);
      if (modalLockCount === 0) {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, originalScrollY);
      }
    };
  }, [isOpen]);
}

/**
 * Intercepts the Android/system back button to close modals
 * instead of navigating away from the app.
 */
export function useHistoryModal(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;

    let closedByBack = false;
    let isCleanedUp = false;

    const timer = setTimeout(() => {
      if (isCleanedUp) return;
      window.history.pushState({ modalOpen: true }, '');

      const handlePopState = () => {
        closedByBack = true;
        onClose();
      };

      window.addEventListener('popstate', handlePopState, { once: true });

      cleanupListener = () => {
        window.removeEventListener('popstate', handlePopState);
        if (!closedByBack && window.history.state?.modalOpen) {
          window.history.back();
        }
      };
    }, 50);

    let cleanupListener: (() => void) | null = null;

    return () => {
      isCleanedUp = true;
      clearTimeout(timer);
      if (cleanupListener) cleanupListener();
};
  }, [isOpen, onClose]);
}