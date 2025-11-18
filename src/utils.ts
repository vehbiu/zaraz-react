import type { ZarazAPI } from './types';

/**
 * Check if code is running in a browser environment
 */
export const isBrowser = (): boolean => {
  return typeof window !== 'undefined' && typeof window.document !== 'undefined';
};

/**
 * Check if Zaraz API is available
 */
export const isZarazAvailable = (): boolean => {
  return isBrowser() && typeof window.zaraz !== 'undefined';
};

/**
 * Get the Zaraz API object if available
 */
export const getZarazAPI = (): ZarazAPI | null => {
  if (!isZarazAvailable()) {
    return null;
  }
  return window.zaraz as ZarazAPI;
};

/**
 * Wait for Zaraz to load
 * @param timeout - Maximum time to wait in milliseconds
 * @returns Promise that resolves when Zaraz is loaded or rejects on timeout
 */
export const waitForZaraz = (timeout: number = 5000): Promise<ZarazAPI> => {
  return new Promise((resolve, reject) => {
    if (!isBrowser()) {
      reject(new Error('Not running in browser environment'));
      return;
    }

    // Check if already loaded
    if (isZarazAvailable()) {
      resolve(window.zaraz as ZarazAPI);
      return;
    }

    // Set up polling
    const startTime = Date.now();
    const pollInterval = 100;

    const poll = () => {
      if (isZarazAvailable()) {
        resolve(window.zaraz as ZarazAPI);
        return;
      }

      if (Date.now() - startTime >= timeout) {
        reject(new Error(`Zaraz failed to load within ${timeout}ms`));
        return;
      }

      setTimeout(poll, pollInterval);
    };

    poll();
  });
};

/**
 * Create a safe wrapper for Zaraz API calls that handles errors gracefully
 */
export const safeZarazCall = async <T>(
  fn: () => T | Promise<T>,
  onError?: (error: Error) => void,
  devMode: boolean = false
): Promise<T | void> => {
  try {
    if (!isBrowser()) {
      if (devMode) {
        console.warn('[Zaraz] Skipping call in non-browser environment');
      }
      return;
    }

    return await fn();
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));

    if (devMode) {
      console.error('[Zaraz] Error:', err);
    }

    if (onError) {
      onError(err);
    }
  }
};

/**
 * Log debug information in development mode
 */
export const devLog = (devMode: boolean, message: string, ...args: unknown[]): void => {
  if (devMode && isBrowser()) {
    console.log(`[Zaraz] ${message}`, ...args);
  }
};

/**
 * Validate event name (basic validation)
 */
export const validateEventName = (eventName: string): boolean => {
  return typeof eventName === 'string' && eventName.length > 0;
};

/**
 * Validate event properties
 */
export const validateEventProperties = (
  properties: Record<string, unknown>
): properties is Record<string, string | number | boolean | undefined> => {
  return Object.values(properties).every(
    (value) =>
      typeof value === 'string' ||
      typeof value === 'number' ||
      typeof value === 'boolean' ||
      value === undefined
  );
};
