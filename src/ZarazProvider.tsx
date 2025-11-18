import React, { createContext, useEffect, useState, useCallback, useMemo } from 'react';
import type {
  ZarazConfig,
  ZarazContextValue,
  EventProperties,
  ZarazSetOptions,
  ZarazEcommerceEvent,
  ZarazEcommerceEventParams,
} from './types';
import {
  isBrowser,
  isZarazAvailable,
  getZarazAPI,
  waitForZaraz,
  safeZarazCall,
  devLog,
  validateEventName,
  validateEventProperties,
} from './utils';
import { DEFAULT_CONFIG } from './constants';

/**
 * Zaraz React Context
 */
export const ZarazContext = createContext<ZarazContextValue | null>(null);

export interface ZarazProviderProps {
  /**
   * Configuration options
   */
  config?: ZarazConfig;
  /**
   * Child components
   */
  children: React.ReactNode;
}

/**
 * Zaraz Provider Component
 *
 * Wraps your application to provide Zaraz functionality via React Context.
 * Handles Zaraz loading, SSR compatibility, and provides type-safe tracking methods.
 *
 * @example
 * ```tsx
 * import { ZarazProvider } from '@zaraz/react';
 *
 * function App() {
 *   return (
 *     <ZarazProvider config={{ devMode: true }}>
 *       <YourApp />
 *     </ZarazProvider>
 *   );
 * }
 * ```
 */
export const ZarazProvider: React.FC<ZarazProviderProps> = ({ config = {}, children }) => {
  const [isReady, setIsReady] = useState(false);

  // Merge config with defaults
  const mergedConfig = useMemo(
    () => ({
      ...DEFAULT_CONFIG,
      ...config,
    }),
    [config]
  );

  // Initialize Zaraz on mount
  useEffect(() => {
    if (!isBrowser()) {
      devLog(mergedConfig.devMode, 'Not in browser environment, skipping initialization');
      return;
    }

    const initZaraz = async () => {
      try {
        // Check if already available
        if (isZarazAvailable()) {
          devLog(mergedConfig.devMode, 'Zaraz already loaded');
          setIsReady(true);

          // Enable debug mode if configured
          if (mergedConfig.debug && mergedConfig.debugKey) {
            getZarazAPI()?.debug(mergedConfig.debugKey);
          }
          return;
        }

        // Wait for Zaraz to load if configured
        if (mergedConfig.waitForLoad) {
          devLog(mergedConfig.devMode, `Waiting for Zaraz to load (timeout: ${mergedConfig.loadTimeout}ms)`);
          await waitForZaraz(mergedConfig.loadTimeout);
          devLog(mergedConfig.devMode, 'Zaraz loaded successfully');
          setIsReady(true);

          // Enable debug mode if configured
          if (mergedConfig.debug && mergedConfig.debugKey) {
            getZarazAPI()?.debug(mergedConfig.debugKey);
          }
        } else {
          // Don't wait, just set ready if available
          setIsReady(isZarazAvailable());
        }
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        devLog(mergedConfig.devMode, 'Failed to initialize Zaraz:', err.message);
        if (mergedConfig.onError) {
          mergedConfig.onError(err);
        }
      }
    };

    initZaraz();
  }, [mergedConfig]);

  /**
   * Track a custom event
   */
  const track = useCallback(
    async (eventName: string, eventProperties?: EventProperties): Promise<void> => {
      return safeZarazCall(
        async () => {
          if (!validateEventName(eventName)) {
            throw new Error('Invalid event name');
          }

          if (eventProperties && !validateEventProperties(eventProperties)) {
            throw new Error('Invalid event properties');
          }

          const zaraz = getZarazAPI();
          if (!zaraz) {
            throw new Error('Zaraz is not available');
          }

          devLog(mergedConfig.devMode, 'Tracking event:', eventName, eventProperties);
          await zaraz.track(eventName, eventProperties);
        },
        mergedConfig.onError,
        mergedConfig.devMode
      );
    },
    [mergedConfig]
  );

  /**
   * Set a persistent variable
   */
  const set = useCallback(
    (
      key: string,
      value: string | number | boolean | undefined,
      options?: ZarazSetOptions
    ): void => {
      safeZarazCall(
        () => {
          const zaraz = getZarazAPI();
          if (!zaraz) {
            throw new Error('Zaraz is not available');
          }

          devLog(mergedConfig.devMode, 'Setting variable:', key, value, options);
          zaraz.set(key, value, options);
        },
        mergedConfig.onError,
        mergedConfig.devMode
      );
    },
    [mergedConfig]
  );

  /**
   * Track e-commerce events
   */
  const ecommerce = useCallback(
    async <T extends ZarazEcommerceEvent>(
      eventName: T,
      parameters: ZarazEcommerceEventParams<T>
    ): Promise<void> => {
      return safeZarazCall(
        async () => {
          const zaraz = getZarazAPI();
          if (!zaraz) {
            throw new Error('Zaraz is not available');
          }

          devLog(mergedConfig.devMode, 'Tracking e-commerce event:', eventName, parameters);
          await zaraz.ecommerce(eventName, parameters);
        },
        mergedConfig.onError,
        mergedConfig.devMode
      );
    },
    [mergedConfig]
  );

  /**
   * Enable or disable debug mode
   */
  const debug = useCallback(
    (debugKey?: string): void => {
      safeZarazCall(
        () => {
          const zaraz = getZarazAPI();
          if (!zaraz) {
            throw new Error('Zaraz is not available');
          }

          devLog(mergedConfig.devMode, debugKey ? 'Enabling debug mode' : 'Disabling debug mode');
          zaraz.debug(debugKey);
        },
        mergedConfig.onError,
        mergedConfig.devMode
      );
    },
    [mergedConfig]
  );

  const contextValue: ZarazContextValue = useMemo(
    () => ({
      isReady,
      track,
      set,
      ecommerce,
      debug,
      config: mergedConfig,
    }),
    [isReady, track, set, ecommerce, debug, mergedConfig]
  );

  return <ZarazContext.Provider value={contextValue}>{children}</ZarazContext.Provider>;
};

ZarazProvider.displayName = 'ZarazProvider';
