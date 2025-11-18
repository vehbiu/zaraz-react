/**
 * @zaraz/react - A powerful, type-safe React library for Cloudflare Zaraz Web API
 *
 * @example
 * ```tsx
 * import { ZarazProvider, useZaraz, useZarazEcommerce } from '@zaraz/react';
 *
 * function App() {
 *   return (
 *     <ZarazProvider config={{ devMode: true }}>
 *       <MyApp />
 *     </ZarazProvider>
 *   );
 * }
 *
 * function MyComponent() {
 *   const { track, set, isReady } = useZaraz();
 *   const ecommerce = useZarazEcommerce();
 *
 *   const handlePurchase = () => {
 *     ecommerce.completeOrder({
 *       order_id: '12345',
 *       total: 99.99,
 *       currency: 'USD',
 *       products: [{ product_id: 'abc', name: 'Product', price: 99.99, quantity: 1 }],
 *     });
 *   };
 *
 *   return <button onClick={handlePurchase}>Complete Purchase</button>;
 * }
 * ```
 */

// Main provider and context
export { ZarazProvider, ZarazContext } from './ZarazProvider';
export type { ZarazProviderProps } from './ZarazProvider';

// Hooks
export { useZaraz } from './useZaraz';
export { useZarazEcommerce } from './useZarazEcommerce';
export type { UseZarazEcommerceReturn } from './useZarazEcommerce';

// Types
export type {
  ZarazConfig,
  ZarazContextValue,
  ZarazSetScope,
  ZarazSetOptions,
  EventProperties,
  ZarazProduct,
  ZarazEcommerceEvent,
  ZarazEcommerceEventParams,
  ProductListEventParams,
  SingleProductEventParams,
  ProductSearchEventParams,
  CheckoutStepEventParams,
  PaymentInfoEventParams,
  OrderEventParams,
  PromotionEventParams,
  ZarazAPI,
} from './types';

// Utilities (for advanced usage)
export {
  isBrowser,
  isZarazAvailable,
  getZarazAPI,
  waitForZaraz,
} from './utils';

// Constants
export { ECOMMERCE_EVENTS, VALID_SCOPES } from './constants';
