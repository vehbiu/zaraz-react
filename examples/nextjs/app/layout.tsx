import { ZarazProvider } from '@zaraz/react';
import './globals.css';

export const metadata = {
  title: 'Zaraz React Example',
  description: 'Example Next.js app using @zaraz/react',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/*
          Zaraz script is automatically injected by Cloudflare.
          If testing locally, you may need to manually add it.
        */}
      </head>
      <body>
        <ZarazProvider
          config={{
            devMode: process.env.NODE_ENV === 'development',
            waitForLoad: true,
            loadTimeout: 5000,
            onError: (error) => {
              console.error('Zaraz error:', error);
            },
          }}
        >
          <div className="container">
            <nav className="nav">
              <a href="/">Home</a>
              <a href="/product/1">Product</a>
              <a href="/checkout">Checkout</a>
            </nav>
            {children}
          </div>
        </ZarazProvider>
      </body>
    </html>
  );
}
