// Pure utility functions - TDD approach (tests written first)

export const add = (a, b) => a + b;

export const multiply = (a, b) => a * b;

export const capitalize = (str) => {
  if (!str || typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const filterBySearch = (items, query) =>
  items.filter(item => item.toLowerCase().includes(query.toLowerCase()));

export const calculateTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0);

export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);