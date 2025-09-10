import { formatNumber, formatCurrency, debounce, generateId } from '@/lib/utils';

describe('Utility Functions', () => {
  describe('formatNumber', () => {
    it('formats numbers with default 2 decimal places', () => {
      expect(formatNumber(123.456)).toBe('123.46');
      expect(formatNumber(123)).toBe('123.00');
    });

    it('formats numbers with custom decimal places', () => {
      expect(formatNumber(123.456, 0)).toBe('123');
      expect(formatNumber(123.456, 1)).toBe('123.5');
      expect(formatNumber(123.456, 3)).toBe('123.456');
    });

    it('handles large numbers with proper formatting', () => {
      expect(formatNumber(1234567.89)).toBe('1,234,567.89');
    });

    it('handles small numbers', () => {
      expect(formatNumber(0.001, 3)).toBe('0.001');
      expect(formatNumber(0.001, 2)).toBe('0.00');
    });
  });

  describe('formatCurrency', () => {
    it('formats currency with dollar sign and cents', () => {
      expect(formatCurrency(123.45)).toBe('$123.45');
      expect(formatCurrency(123)).toBe('$123.00');
    });

    it('handles large amounts', () => {
      expect(formatCurrency(1234567.89)).toBe('$1,234,567.89');
    });

    it('handles zero and small amounts', () => {
      expect(formatCurrency(0)).toBe('$0.00');
      expect(formatCurrency(0.01)).toBe('$0.01');
    });

    it('handles negative amounts', () => {
      expect(formatCurrency(-123.45)).toBe('-$123.45');
    });
  });

  describe('debounce', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('delays function execution', () => {
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 100);

      debouncedFn('test');
      expect(mockFn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(100);
      expect(mockFn).toHaveBeenCalledWith('test');
    });

    it('cancels previous calls when called multiple times', () => {
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 100);

      debouncedFn('first');
      debouncedFn('second');
      debouncedFn('third');

      jest.advanceTimersByTime(100);

      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenCalledWith('third');
    });

    it('allows multiple executions after delay', () => {
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 100);

      debouncedFn('first');
      jest.advanceTimersByTime(100);

      debouncedFn('second');
      jest.advanceTimersByTime(100);

      expect(mockFn).toHaveBeenCalledTimes(2);
      expect(mockFn).toHaveBeenNthCalledWith(1, 'first');
      expect(mockFn).toHaveBeenNthCalledWith(2, 'second');
    });
  });

  describe('generateId', () => {
    it('generates a string ID', () => {
      const id = generateId();
      expect(typeof id).toBe('string');
      expect(id.length).toBeGreaterThan(0);
    });

    it('generates unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });

    it('generates UUIDs in correct format', () => {
      const id = generateId();
      // UUID v4 format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      expect(id).toMatch(uuidRegex);
    });
  });
});