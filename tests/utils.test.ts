import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  isBrowser,
  isZarazAvailable,
  getZarazAPI,
  waitForZaraz,
  validateEventName,
  validateEventProperties,
} from '../src/utils';

describe('utils', () => {
  describe('isBrowser', () => {
    it('should return true in browser environment', () => {
      // In test environment with happy-dom, window should be defined
      expect(isBrowser()).toBe(typeof window !== 'undefined');
    });
  });

  describe('isZarazAvailable', () => {
    it('should return false when zaraz is not available', () => {
      expect(isZarazAvailable()).toBe(false);
    });

    it('should return true when zaraz is available', () => {
      (window as any).zaraz = { track: vi.fn() };
      expect(isZarazAvailable()).toBe(true);
    });
  });

  describe('getZarazAPI', () => {
    it('should return null when zaraz is not available', () => {
      expect(getZarazAPI()).toBe(null);
    });

    it('should return zaraz API when available', () => {
      const mockZaraz = { track: vi.fn() };
      (window as any).zaraz = mockZaraz;
      expect(getZarazAPI()).toBe(mockZaraz);
    });
  });

  describe('waitForZaraz', () => {
    beforeEach(() => {
      if (typeof window !== 'undefined') {
        delete (window as any).zaraz;
      }
    });

    it('should resolve immediately if zaraz is already available', async () => {
      if (typeof window === 'undefined') {
        console.warn('Skipping test - window not available');
        return;
      }

      const mockZaraz = { track: vi.fn() };
      (window as any).zaraz = mockZaraz;

      const result = await waitForZaraz();
      expect(result).toBe(mockZaraz);
    });

    it('should wait and resolve when zaraz becomes available', async () => {
      if (typeof window === 'undefined') {
        console.warn('Skipping test - window not available');
        return;
      }

      const mockZaraz = { track: vi.fn() };

      // Make zaraz available after 100ms
      setTimeout(() => {
        (window as any).zaraz = mockZaraz;
      }, 100);

      const result = await waitForZaraz(1000);
      expect(result).toBe(mockZaraz);
    });

    it('should reject after timeout', async () => {
      if (typeof window === 'undefined') {
        console.warn('Skipping test - window not available');
        return;
      }

      await expect(waitForZaraz(100)).rejects.toThrow('Zaraz failed to load within 100ms');
    });
  });

  describe('validateEventName', () => {
    it('should return true for valid event names', () => {
      expect(validateEventName('click')).toBe(true);
      expect(validateEventName('user_signup')).toBe(true);
    });

    it('should return false for invalid event names', () => {
      expect(validateEventName('')).toBe(false);
      expect(validateEventName(123 as any)).toBe(false);
    });
  });

  describe('validateEventProperties', () => {
    it('should return true for valid properties', () => {
      expect(validateEventProperties({ key: 'value' })).toBe(true);
      expect(validateEventProperties({ count: 123 })).toBe(true);
      expect(validateEventProperties({ enabled: true })).toBe(true);
      expect(validateEventProperties({ optional: undefined })).toBe(true);
    });

    it('should return false for invalid properties', () => {
      expect(validateEventProperties({ obj: {} })).toBe(false);
      expect(validateEventProperties({ arr: [] })).toBe(false);
      expect(validateEventProperties({ fn: () => {} })).toBe(false);
    });
  });
});
