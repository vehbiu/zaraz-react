import { useCallback } from 'react';
import { useZaraz } from './useZaraz';
import type {
  ProductListEventParams,
  SingleProductEventParams,
  ProductSearchEventParams,
  CheckoutStepEventParams,
  PaymentInfoEventParams,
  OrderEventParams,
  PromotionEventParams,
} from './types';

/**
 * E-commerce tracking hook
 *
 * Provides convenient methods for tracking e-commerce events with proper typing.
 * Must be used within a ZarazProvider component.
 *
 * @returns Object with type-safe e-commerce tracking methods
 *
 * @example
 * ```tsx
 * function ProductPage({ product }) {
 *   const ecommerce = useZarazEcommerce();
 *
 *   useEffect(() => {
 *     ecommerce.viewProduct({
 *       product_id: product.id,
 *       name: product.name,
 *       price: product.price,
 *       currency: 'USD',
 *     });
 *   }, [product]);
 *
 *   const handleAddToCart = () => {
 *     ecommerce.addProduct({
 *       product_id: product.id,
 *       name: product.name,
 *       price: product.price,
 *       quantity: 1,
 *     });
 *   };
 *
 *   return <button onClick={handleAddToCart}>Add to Cart</button>;
 * }
 * ```
 */
export const useZarazEcommerce = () => {
  const { ecommerce } = useZaraz();

  const viewProductList = useCallback(
    (params: ProductListEventParams) => ecommerce('Product List Viewed', params),
    [ecommerce]
  );

  const searchProducts = useCallback(
    (params: ProductSearchEventParams) => ecommerce('Products Searched', params),
    [ecommerce]
  );

  const clickProduct = useCallback(
    (params: SingleProductEventParams) => ecommerce('Product Clicked', params),
    [ecommerce]
  );

  const addProduct = useCallback(
    (params: SingleProductEventParams) => ecommerce('Product Added', params),
    [ecommerce]
  );

  const addProductToWishlist = useCallback(
    (params: SingleProductEventParams) => ecommerce('Product Added to Wishlist', params),
    [ecommerce]
  );

  const removeProduct = useCallback(
    (params: SingleProductEventParams) => ecommerce('Product Removed', params),
    [ecommerce]
  );

  const viewProduct = useCallback(
    (params: SingleProductEventParams) => ecommerce('Product Viewed', params),
    [ecommerce]
  );

  const viewCart = useCallback(
    (params?: Partial<ProductListEventParams>) => ecommerce('Cart Viewed', params || {}),
    [ecommerce]
  );

  const startCheckout = useCallback(
    (params?: Partial<OrderEventParams>) => ecommerce('Checkout Started', params || {}),
    [ecommerce]
  );

  const viewCheckoutStep = useCallback(
    (params: CheckoutStepEventParams) => ecommerce('Checkout Step Viewed', params),
    [ecommerce]
  );

  const completeCheckoutStep = useCallback(
    (params: CheckoutStepEventParams) => ecommerce('Checkout Step Completed', params),
    [ecommerce]
  );

  const enterPaymentInfo = useCallback(
    (params: PaymentInfoEventParams) => ecommerce('Payment Info Entered', params),
    [ecommerce]
  );

  const completeOrder = useCallback(
    (params: OrderEventParams) => ecommerce('Order Completed', params),
    [ecommerce]
  );

  const updateOrder = useCallback(
    (params: OrderEventParams) => ecommerce('Order Updated', params),
    [ecommerce]
  );

  const refundOrder = useCallback(
    (params: OrderEventParams) => ecommerce('Order Refunded', params),
    [ecommerce]
  );

  const cancelOrder = useCallback(
    (params: OrderEventParams) => ecommerce('Order Cancelled', params),
    [ecommerce]
  );

  const clickPromotion = useCallback(
    (params: PromotionEventParams) => ecommerce('Clicked Promotion', params),
    [ecommerce]
  );

  const viewPromotion = useCallback(
    (params: PromotionEventParams) => ecommerce('Viewed Promotion', params),
    [ecommerce]
  );

  const enterShippingInfo = useCallback(
    (params?: Partial<OrderEventParams>) => ecommerce('Shipping Info Entered', params || {}),
    [ecommerce]
  );

  return {
    // Product list and search
    viewProductList,
    searchProducts,

    // Single product interactions
    clickProduct,
    viewProduct,
    addProduct,
    addProductToWishlist,
    removeProduct,

    // Cart
    viewCart,

    // Checkout flow
    startCheckout,
    viewCheckoutStep,
    completeCheckoutStep,
    enterPaymentInfo,
    enterShippingInfo,

    // Order management
    completeOrder,
    updateOrder,
    refundOrder,
    cancelOrder,

    // Promotions
    clickPromotion,
    viewPromotion,

    // Access to raw ecommerce method for custom events
    raw: ecommerce,
  };
};

export type UseZarazEcommerceReturn = ReturnType<typeof useZarazEcommerce>;
