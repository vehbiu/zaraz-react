/**
 * Scope for zaraz.set() - determines how long the key should persist
 */
export type ZarazSetScope = 'page' | 'session' | 'persist';

/**
 * Options for zaraz.set()
 */
export interface ZarazSetOptions {
  /**
   * Scope determines the lifetime of the key:
   * - 'page': Key exists only for the current page
   * - 'session': Key lasts the whole session
   * - 'persist': Key persists across sessions (default, uses localStorage)
   */
  scope?: ZarazSetScope;
}

/**
 * Base type for event properties - allows any string key with various value types
 */
export type EventProperties = Record<string, string | number | boolean | undefined>;

/**
 * E-commerce product interface
 */
export interface ZarazProduct {
  /** Product ID */
  product_id?: string;
  /** Product SKU number */
  sku?: string;
  /** Product category */
  category?: string;
  /** Product name */
  name?: string;
  /** Product brand name */
  brand?: string;
  /** Product variant (color, size, etc.) */
  variant?: string;
  /** Product price */
  price?: number;
  /** Number of units */
  quantity?: number;
  /** Coupon code associated with product */
  coupon?: string;
  /** Product position in list */
  position?: number;
  /** Currency code */
  currency?: string;
  /** Total value after quantity */
  value?: number;
}

/**
 * E-commerce event names - exact strings from Zaraz API
 */
export type ZarazEcommerceEvent =
  | 'Product List Viewed'
  | 'Products Searched'
  | 'Product Clicked'
  | 'Product Added'
  | 'Product Added to Wishlist'
  | 'Product Removed'
  | 'Product Viewed'
  | 'Cart Viewed'
  | 'Checkout Started'
  | 'Checkout Step Viewed'
  | 'Checkout Step Completed'
  | 'Payment Info Entered'
  | 'Order Completed'
  | 'Order Updated'
  | 'Order Refunded'
  | 'Order Cancelled'
  | 'Clicked Promotion'
  | 'Viewed Promotion'
  | 'Shipping Info Entered';

/**
 * Product list event parameters
 */
export interface ProductListEventParams {
  /** List of products */
  products: ZarazProduct[];
}

/**
 * Single product event parameters
 */
export interface SingleProductEventParams extends ZarazProduct {}

/**
 * Product search event parameters
 */
export interface ProductSearchEventParams {
  /** Search query term */
  query: string;
}

/**
 * Checkout step event parameters
 */
export interface CheckoutStepEventParams {
  /** Checkout step number */
  step: number;
}

/**
 * Payment info event parameters
 */
export interface PaymentInfoEventParams {
  /** Type of payment used */
  payment_type: string;
}

/**
 * Order event parameters
 */
export interface OrderEventParams {
  /** Checkout ID */
  checkout_id?: string;
  /** Order/transaction ID */
  order_id?: string;
  /** Affiliate name */
  affiliation?: string;
  /** Total revenue with discounts */
  total?: number;
  /** Revenue excluding shipping and tax */
  revenue?: number;
  /** Shipping cost */
  shipping?: number;
  /** Total tax */
  tax?: number;
  /** Total discount */
  discount?: number;
  /** Coupon code */
  coupon?: string;
  /** Currency code */
  currency?: string;
  /** List of products in the order */
  products?: ZarazProduct[];
}

/**
 * Promotion event parameters
 */
export interface PromotionEventParams {
  /** Creative asset label */
  creative?: string;
  /** Promotion name */
  name?: string;
  /** Promotion ID */
  promotion_id?: string;
  /** Promotion position */
  position?: number;
}

/**
 * Type-safe mapping of e-commerce events to their parameters
 */
export type ZarazEcommerceEventParams<T extends ZarazEcommerceEvent> =
  T extends 'Product List Viewed'
    ? ProductListEventParams
    : T extends 'Products Searched'
    ? ProductSearchEventParams
    : T extends 'Product Clicked'
    ? SingleProductEventParams
    : T extends 'Product Added'
    ? SingleProductEventParams
    : T extends 'Product Added to Wishlist'
    ? SingleProductEventParams
    : T extends 'Product Removed'
    ? SingleProductEventParams
    : T extends 'Product Viewed'
    ? SingleProductEventParams
    : T extends 'Cart Viewed'
    ? Partial<ProductListEventParams>
    : T extends 'Checkout Started'
    ? Partial<OrderEventParams>
    : T extends 'Checkout Step Viewed'
    ? CheckoutStepEventParams
    : T extends 'Checkout Step Completed'
    ? CheckoutStepEventParams
    : T extends 'Payment Info Entered'
    ? PaymentInfoEventParams
    : T extends 'Order Completed'
    ? OrderEventParams
    : T extends 'Order Updated'
    ? OrderEventParams
    : T extends 'Order Refunded'
    ? OrderEventParams
    : T extends 'Order Cancelled'
    ? OrderEventParams
    : T extends 'Clicked Promotion'
    ? PromotionEventParams
    : T extends 'Viewed Promotion'
    ? PromotionEventParams
    : T extends 'Shipping Info Entered'
    ? Partial<OrderEventParams>
    : Record<string, unknown>;

/**
 * Zaraz Web API interface - matches the global zaraz object
 */
export interface ZarazAPI {
  /**
   * Track a custom event
   * @param eventName - Name of the event to track
   * @param eventProperties - Optional properties to attach to the event
   */
  track: (eventName: string, eventProperties?: EventProperties) => Promise<void>;

  /**
   * Set a persistent variable
   * @param key - Variable key
   * @param value - Variable value (set to undefined to unset)
   * @param options - Optional scope configuration
   */
  set: (
    key: string,
    value: string | number | boolean | undefined,
    options?: ZarazSetOptions
  ) => void;

  /**
   * Track e-commerce events
   * @param eventName - E-commerce event name
   * @param parameters - Event-specific parameters
   */
  ecommerce: <T extends ZarazEcommerceEvent>(
    eventName: T,
    parameters: ZarazEcommerceEventParams<T>
  ) => Promise<void>;

  /**
   * Enable or disable debug mode
   * @param debugKey - Debug key from Zaraz settings, or empty to disable
   */
  debug: (debugKey?: string) => void;
}

/**
 * Configuration options for ZarazProvider
 */
export interface ZarazConfig {
  /**
   * Enable debug mode on initialization
   */
  debug?: boolean;
  /**
   * Debug key for Zaraz debug mode
   */
  debugKey?: string;
  /**
   * Wait for Zaraz to load before tracking events
   * @default true
   */
  waitForLoad?: boolean;
  /**
   * Timeout in milliseconds to wait for Zaraz to load
   * @default 5000
   */
  loadTimeout?: number;
  /**
   * Custom error handler for tracking failures
   */
  onError?: (error: Error) => void;
  /**
   * Log events to console in development
   * @default false
   */
  devMode?: boolean;
}

/**
 * Zaraz context value
 */
export interface ZarazContextValue {
  /**
   * Whether Zaraz is loaded and ready
   */
  isReady: boolean;
  /**
   * Track a custom event
   */
  track: (eventName: string, eventProperties?: EventProperties) => Promise<void>;
  /**
   * Set a persistent variable
   */
  set: (
    key: string,
    value: string | number | boolean | undefined,
    options?: ZarazSetOptions
  ) => void;
  /**
   * Track e-commerce events
   */
  ecommerce: <T extends ZarazEcommerceEvent>(
    eventName: T,
    parameters: ZarazEcommerceEventParams<T>
  ) => Promise<void>;
  /**
   * Enable or disable debug mode
   */
  debug: (debugKey?: string) => void;
  /**
   * Configuration
   */
  config: ZarazConfig;
}

/**
 * Global zaraz object extension
 */
declare global {
  interface Window {
    zaraz?: ZarazAPI;
  }
}
