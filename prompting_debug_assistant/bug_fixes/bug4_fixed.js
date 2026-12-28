#!/usr/bin/env node
// Compute the total price of an order, including the delivery fee.

const DEFAULT_FEE = 5;

function orderTotal(order) {
  const itemsTotal = order.items.reduce((sum, item) => sum + item.price, 0);
  const fee = order.delivery?.fee ?? DEFAULT_FEE;
  return itemsTotal + fee;
}

const orders = [
  { items: [{ price: 20 }, { price: 10 }], delivery: { fee: 3 } },
  { items: [{ price: 50 }], delivery: { fee: 0 } }, // free delivery
  { items: [{ price: 15 }] } // no delivery info: DEFAULT_FEE applies
];

for (const order of orders) {
  console.log(orderTotal(order));
}
