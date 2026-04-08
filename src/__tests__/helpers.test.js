import { add, multiply, capitalize, filterBySearch, calculateTotal, isValidEmail } from '../utils/helpers';

// 1. Unit Tests - Jest
describe('helpers.js - Unit Tests', () => {

  describe('add()', () => {
    test('adds two positive numbers', () => expect(add(2, 3)).toBe(5));
    test('adds negative numbers', () => expect(add(-1, -2)).toBe(-3));
    test('adds zero', () => expect(add(5, 0)).toBe(5));
  });

  describe('multiply()', () => {
    test('multiplies two numbers', () => expect(multiply(3, 4)).toBe(12));
    test('multiply by zero returns 0', () => expect(multiply(5, 0)).toBe(0));
  });

  describe('capitalize()', () => {
    test('capitalizes first letter', () => expect(capitalize('hello')).toBe('Hello'));
    test('lowercases rest', () => expect(capitalize('hELLO')).toBe('Hello'));
    test('returns empty string for invalid input', () => expect(capitalize(null)).toBe(''));
    test('returns empty string for empty input', () => expect(capitalize('')).toBe(''));
  });

  describe('filterBySearch()', () => {
    const items = ['Apple', 'Banana', 'Cherry'];
    test('filters matching items', () => expect(filterBySearch(items, 'an')).toEqual(['Banana']));
    test('is case insensitive', () => expect(filterBySearch(items, 'apple')).toEqual(['Apple']));
    test('returns all on empty query', () => expect(filterBySearch(items, '')).toEqual(items));
    test('returns empty array for no match', () => expect(filterBySearch(items, 'xyz')).toEqual([]));
  });

  describe('calculateTotal()', () => {
    test('calculates total correctly', () => {
      const items = [{ price: 10, qty: 2 }, { price: 5, qty: 3 }];
      expect(calculateTotal(items)).toBe(35);
    });
    test('returns 0 for empty array', () => expect(calculateTotal([])).toBe(0));
  });

  describe('isValidEmail()', () => {
    test('validates correct email', () => expect(isValidEmail('test@example.com')).toBe(true));
    test('rejects email without @', () => expect(isValidEmail('testexample.com')).toBe(false));
    test('rejects empty string', () => expect(isValidEmail('')).toBe(false));
  });
});