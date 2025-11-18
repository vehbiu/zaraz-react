/**
 * Default configuration values
 */
export const DEFAULT_CONFIG = {
  waitForLoad: true,
  loadTimeout: 5000,
  devMode: false,
  debug: false,
} as const;

/**
 * E-commerce event names for validation and type checking
 */
export const ECOMMERCE_EVENTS = [
  'Product List Viewed',
  'Products Searched',
  'Product Clicked',
  'Product Added',
  'Product Added to Wishlist',
  'Product Removed',
  'Product Viewed',
  'Cart Viewed',
  'Checkout Started',
  'Checkout Step Viewed',
  'Checkout Step Completed',
  'Payment Info Entered',
  'Order Completed',
  'Order Updated',
  'Order Refunded',
  'Order Cancelled',
  'Clicked Promotion',
  'Viewed Promotion',
  'Shipping Info Entered',
] as const;

/**
 * Valid scope values for zaraz.set()
 */
export const VALID_SCOPES = ['page', 'session', 'persist'] as const;
