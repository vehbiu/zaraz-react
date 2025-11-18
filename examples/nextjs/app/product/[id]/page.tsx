'use client';

import { useZarazEcommerce } from '@zaraz/react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

// Mock product data
const products = {
  '1': {
    id: '1',
    name: 'Classic T-Shirt',
    price: 29.99,
    brand: 'Cool Brand',
    category: 'Apparel',
    sku: 'TS-001',
  },
  '2': {
    id: '2',
    name: 'Premium Hoodie',
    price: 59.99,
    brand: 'Cool Brand',
    category: 'Apparel',
    sku: 'HD-001',
  },
};

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = products[productId as keyof typeof products] || products['1'];
  const [quantity, setQuantity] = useState(1);

  const ecommerce = useZarazEcommerce();

  useEffect(() => {
    // Track product view
    ecommerce.viewProduct({
      product_id: product.id,
      name: product.name,
      price: product.price,
      brand: product.brand,
      category: product.category,
      sku: product.sku,
      currency: 'USD',
    });
  }, [product, ecommerce]);

  const handleAddToCart = async () => {
    await ecommerce.addProduct({
      product_id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      brand: product.brand,
      category: product.category,
      sku: product.sku,
      currency: 'USD',
    });

    alert(`Added ${quantity} ${product.name}(s) to cart!`);
  };

  const handleAddToWishlist = async () => {
    await ecommerce.addProductToWishlist({
      product_id: product.id,
      name: product.name,
      price: product.price,
      currency: 'USD',
    });

    alert('Added to wishlist!');
  };

  return (
    <main className="main">
      <h1>{product.name}</h1>

      <div className="product-details">
        <div className="product-info">
          <p className="price">${product.price.toFixed(2)}</p>
          <p>Brand: {product.brand}</p>
          <p>Category: {product.category}</p>
          <p>SKU: {product.sku}</p>
        </div>

        <div className="product-actions">
          <div className="quantity-selector">
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              max="10"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            />
          </div>

          <button onClick={handleAddToCart} className="button button-primary">
            Add to Cart
          </button>

          <button onClick={handleAddToWishlist} className="button">
            Add to Wishlist
          </button>
        </div>
      </div>

      <div className="section">
        <h2>Related Products</h2>
        <ul>
          <li>
            <a href="/product/1">Classic T-Shirt</a>
          </li>
          <li>
            <a href="/product/2">Premium Hoodie</a>
          </li>
        </ul>
      </div>
    </main>
  );
}
