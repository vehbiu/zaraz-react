'use client';

import { useZaraz } from '@zaraz/react';
import { useEffect, useState } from 'react';

export default function Home() {
  const { track, set, isReady } = useZaraz();
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    // Set page-level variable
    set('page_name', 'home', { scope: 'page' });

    // Track page view
    track('page_view', { page: 'home' });

    return () => {
      // Clean up page-level variable
      set('page_name', undefined);
    };
  }, [track, set]);

  const handleButtonClick = async () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    await track('button_clicked', {
      button_name: 'demo_button',
      click_count: newCount,
    });
  };

  const handleSignUp = async () => {
    await track('sign_up_started', {
      source: 'home_page',
    });

    // Simulate setting user ID after signup
    set('user_id', 'demo_user_123', { scope: 'persist' });

    alert('Sign up tracked! User ID set.');
  };

  return (
    <main className="main">
      <h1>@zaraz/react Example</h1>

      <div className="status">
        <strong>Zaraz Status:</strong> {isReady ? '✅ Ready' : '⏳ Loading...'}
      </div>

      <section className="section">
        <h2>Basic Event Tracking</h2>
        <p>Click the button to track a custom event:</p>
        <button onClick={handleButtonClick} className="button">
          Click Me (Clicked: {clickCount})
        </button>
      </section>

      <section className="section">
        <h2>User Tracking</h2>
        <p>Simulate a sign-up to set persistent user data:</p>
        <button onClick={handleSignUp} className="button button-primary">
          Sign Up
        </button>
      </section>

      <section className="section">
        <h2>Examples</h2>
        <ul>
          <li>
            <a href="/product/1">View Product Page</a> - Track product views
          </li>
          <li>
            <a href="/checkout">Checkout Page</a> - Track e-commerce checkout flow
          </li>
        </ul>
      </section>
    </main>
  );
}
