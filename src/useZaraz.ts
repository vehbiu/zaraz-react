import { useContext } from 'react';
import { ZarazContext } from './ZarazProvider';
import type { ZarazContextValue } from './types';

/**
 * Hook to access Zaraz functionality
 *
 * Must be used within a ZarazProvider component.
 *
 * @returns Zaraz context with track, set, ecommerce, and debug methods
 * @throws Error if used outside of ZarazProvider
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { track, isReady } = useZaraz();
 *
 *   const handleClick = () => {
 *     track('button_clicked', { label: 'Sign Up' });
 *   };
 *
 *   return <button onClick={handleClick}>Sign Up</button>;
 * }
 * ```
 */
export const useZaraz = (): ZarazContextValue => {
  const context = useContext(ZarazContext);

  if (!context) {
    throw new Error('useZaraz must be used within a ZarazProvider');
  }

  return context;
};
