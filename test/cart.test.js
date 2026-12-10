const test = require('node:test');
const assert = require('node:assert/strict');
const { subtotal, applyDiscount } = require('../src/cart');

test('subtotal adds price times quantity', () => {
  assert.equal(subtotal([{ price: 10, qty: 2 }, { price: 5, qty: 1 }]), 25);
});

test('applyDiscount takes 10% off 100', () => {
  assert.equal(applyDiscount(100, 10), 90);
});
