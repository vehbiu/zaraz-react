'use client';

import { useZarazEcommerce } from '@zaraz/react';
import { useState, useEffect } from 'react';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const ecommerce = useZarazEcommerce();

  // Mock cart items
  const cartItems = [
    {
      product_id: '1',
      name: 'Classic T-Shirt',
      price: 29.99,
      quantity: 2,
      sku: 'TS-001',
      category: 'Apparel',
    },
    {
      product_id: '2',
      name: 'Premium Hoodie',
      price: 59.99,
      quantity: 1,
      sku: 'HD-001',
      category: 'Apparel',
    },
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = total * 0.1;
  const shipping = 5.99;
  const grandTotal = total + tax + shipping;

  useEffect(() => {
    // Track checkout started
    ecommerce.startCheckout({
      products: cartItems,
      currency: 'USD',
      total: grandTotal,
    });
  }, []);

  useEffect(() => {
    // Track checkout step viewed
    ecommerce.viewCheckoutStep({ step });
  }, [step]);

  const handleNextStep = async () => {
    await ecommerce.completeCheckoutStep({ step });
    setStep(step + 1);
  };

  const handlePaymentInfo = async () => {
    await ecommerce.enterPaymentInfo({
      payment_type: 'credit_card',
    });
    handleNextStep();
  };

  const handleShippingInfo = async () => {
    await ecommerce.enterShippingInfo({
      shipping: shipping,
      currency: 'USD',
    });
    handleNextStep();
  };

  const handleCompleteOrder = async () => {
    await ecommerce.completeOrder({
      order_id: `ORD-${Date.now()}`,
      total: grandTotal,
      revenue: total,
      shipping: shipping,
      tax: tax,
      currency: 'USD',
      products: cartItems,
    });

    alert('Order completed! Check your console for tracking data.');
    setStep(1);
  };

  return (
    <main className="main">
      <h1>Checkout</h1>

      <div className="checkout-progress">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Cart</div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Shipping</div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Payment</div>
        <div className={`step ${step >= 4 ? 'active' : ''}`}>4. Review</div>
      </div>

      <div className="checkout-content">
        {step === 1 && (
          <section className="section">
            <h2>Your Cart</h2>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.product_id} className="cart-item">
                  <span>{item.name}</span>
                  <span>
                    ${item.price.toFixed(2)} × {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <p>Subtotal: ${total.toFixed(2)}</p>
              <p>Tax: ${tax.toFixed(2)}</p>
              <p>Shipping: ${shipping.toFixed(2)}</p>
              <p className="total">Total: ${grandTotal.toFixed(2)}</p>
            </div>
            <button onClick={handleNextStep} className="button button-primary">
              Continue to Shipping
            </button>
          </section>
        )}

        {step === 2 && (
          <section className="section">
            <h2>Shipping Information</h2>
            <div className="form">
              <input type="text" placeholder="Full Name" />
              <input type="text" placeholder="Address" />
              <input type="text" placeholder="City" />
              <input type="text" placeholder="ZIP Code" />
            </div>
            <button onClick={handleShippingInfo} className="button button-primary">
              Continue to Payment
            </button>
          </section>
        )}

        {step === 3 && (
          <section className="section">
            <h2>Payment Information</h2>
            <div className="form">
              <input type="text" placeholder="Card Number" />
              <input type="text" placeholder="Expiry Date" />
              <input type="text" placeholder="CVV" />
            </div>
            <button onClick={handlePaymentInfo} className="button button-primary">
              Review Order
            </button>
          </section>
        )}

        {step === 4 && (
          <section className="section">
            <h2>Review Your Order</h2>
            <div className="cart-summary">
              <p>Items: {cartItems.length}</p>
              <p>Total: ${grandTotal.toFixed(2)}</p>
            </div>
            <button onClick={handleCompleteOrder} className="button button-primary">
              Complete Order
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
