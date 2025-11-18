import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import React from 'react';
import { ZarazProvider } from '../src/ZarazProvider';
import { useZaraz } from '../src/useZaraz';

describe('useZaraz', () => {
  beforeEach(() => {
    if (typeof window !== 'undefined') {
      delete (window as any).zaraz;
    }
  });

  it('should throw error when used outside of ZarazProvider', () => {
    expect(() => {
      renderHook(() => useZaraz());
    }).toThrow('useZaraz must be used within a ZarazProvider');
  });

  it('should return context value when used inside ZarazProvider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ZarazProvider>{children}</ZarazProvider>
    );

    const { result } = renderHook(() => useZaraz(), { wrapper });

    expect(result.current).toHaveProperty('track');
    expect(result.current).toHaveProperty('set');
    expect(result.current).toHaveProperty('ecommerce');
    expect(result.current).toHaveProperty('debug');
    expect(result.current).toHaveProperty('isReady');
    expect(result.current).toHaveProperty('config');
  });

  it('should set isReady to true when zaraz is available', async () => {
    (window as any).zaraz = {
      track: vi.fn().mockResolvedValue(undefined),
      set: vi.fn(),
      ecommerce: vi.fn().mockResolvedValue(undefined),
      debug: vi.fn(),
    };

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ZarazProvider>{children}</ZarazProvider>
    );

    const { result } = renderHook(() => useZaraz(), { wrapper });

    await waitFor(() => {
      expect(result.current.isReady).toBe(true);
    });
  });

  it('should call zaraz.track when track is called', async () => {
    const mockTrack = vi.fn().mockResolvedValue(undefined);
    (window as any).zaraz = {
      track: mockTrack,
      set: vi.fn(),
      ecommerce: vi.fn().mockResolvedValue(undefined),
      debug: vi.fn(),
    };

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ZarazProvider>{children}</ZarazProvider>
    );

    const { result } = renderHook(() => useZaraz(), { wrapper });

    await waitFor(() => {
      expect(result.current.isReady).toBe(true);
    });

    await result.current.track('test_event', { key: 'value' });

    expect(mockTrack).toHaveBeenCalledWith('test_event', { key: 'value' });
  });

  it('should call zaraz.set when set is called', async () => {
    const mockSet = vi.fn();
    (window as any).zaraz = {
      track: vi.fn().mockResolvedValue(undefined),
      set: mockSet,
      ecommerce: vi.fn().mockResolvedValue(undefined),
      debug: vi.fn(),
    };

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ZarazProvider>{children}</ZarazProvider>
    );

    const { result } = renderHook(() => useZaraz(), { wrapper });

    await waitFor(() => {
      expect(result.current.isReady).toBe(true);
    });

    result.current.set('user_id', '123', { scope: 'persist' });

    expect(mockSet).toHaveBeenCalledWith('user_id', '123', { scope: 'persist' });
  });
});
