import { afterEach, beforeAll } from 'vitest';

// Ensure window is available
beforeAll(() => {
  if (typeof window === 'undefined') {
    throw new Error('Window is not defined - test environment may not be configured correctly');
  }
});

// Clean up after each test
afterEach(() => {
  // Clear any zaraz mock
  if (typeof window !== 'undefined') {
    delete (window as any).zaraz;
  }
});
