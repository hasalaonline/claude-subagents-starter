// Tiny shopping-cart module for trying out the subagents.

/**
 * Total price of the items, before discount.
 * @param {{price: number, qty: number}[]} items
 */
function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/**
 * Apply a percentage discount, e.g. applyDiscount(100, 10) === 90.
 */
function applyDiscount(amount, percent) {
  return amount + (amount * percent) / 100;
}

module.exports = { subtotal, applyDiscount };
