import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

// CartSlice.jsx is plain JavaScript. Resolve its package import to a file URL
// so Node can exercise the real Redux reducer without a browser or JSX loader.
const source = (await readFile(new URL('../src/CartSlice.jsx', import.meta.url), 'utf8'))
  .replace("'@reduxjs/toolkit'", JSON.stringify(import.meta.resolve('@reduxjs/toolkit')));
const { default: reducer, addItem, removeItem, incrementQuantity, decrementQuantity, updateQuantity, selectTotalQuantity, selectTotalCost } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
const plant = { id: 'snake-plant', name: 'Snake Plant', priceCents: 1500, image: 'images/snake-plant.jpg' };
const other = { id: 'mint', name: 'Mint', priceCents: 1200, image: 'images/mint.jpg' };
const root = (cart) => ({ cart });

test('adding two different plants calculates total units and cost', () => {
  const cart = reducer(reducer(undefined, addItem(plant)), addItem(other));
  assert.equal(cart.items.length, 2);
  assert.equal(selectTotalQuantity(root(cart)), 2);
  assert.equal(selectTotalCost(root(cart)), 2700);
});
test('repeated add and quantity changes update units, line cost and total', () => {
  let cart = reducer(undefined, addItem(plant));
  cart = reducer(cart, addItem(plant));
  cart = reducer(cart, incrementQuantity(plant.id));
  assert.equal(cart.items.length, 1);
  assert.equal(cart.items[0].quantity, 3);
  assert.equal(selectTotalCost(root(cart)), 4500);
  cart = reducer(cart, decrementQuantity(plant.id));
  assert.equal(selectTotalQuantity(root(cart)), 2);
  assert.equal(selectTotalCost(root(cart)), 3000);
});
test('decrement at one never makes an invalid or zero quantity', () => {
  const cart = reducer(reducer(undefined, addItem(plant)), decrementQuantity(plant.id));
  assert.equal(cart.items[0].quantity, 1);
});
test('deletion removes the full line and adding again resets quantity to one', () => {
  let cart = reducer(reducer(undefined, addItem(plant)), addItem(other));
  cart = reducer(cart, incrementQuantity(plant.id));
  cart = reducer(cart, removeItem(plant.id));
  assert.equal(selectTotalCost(root(cart)), 1200);
  assert.equal(selectTotalQuantity(root(cart)), 1);
  cart = reducer(cart, addItem(plant));
  assert.equal(cart.items.find((item) => item.id === plant.id).quantity, 1);
});
test('quantity updates reject negative, fractional and non-finite values', () => {
  let cart = reducer(undefined, addItem(plant));
  for (const quantity of [-2, 0, 1.2, NaN, Infinity]) {
    cart = reducer(cart, updateQuantity({ id: plant.id, quantity }));
    assert.equal(cart.items[0].quantity, 1);
  }
  cart = reducer(cart, updateQuantity({ id: plant.id, quantity: 5 }));
  assert.equal(selectTotalCost(root(cart)), 7500);
});
test('actions for a missing ID leave the cart intact', () => {
  const cart = reducer(undefined, addItem(plant));
  for (const action of [incrementQuantity('missing'), decrementQuantity('missing'), removeItem('missing')]) {
    assert.deepEqual(reducer(cart, action), cart);
  }
});
test('removing the final plant resets totals to zero', () => {
  const cart = reducer(reducer(undefined, addItem(plant)), removeItem(plant.id));
  assert.deepEqual(cart.items, []);
  assert.equal(selectTotalQuantity(root(cart)), 0);
  assert.equal(selectTotalCost(root(cart)), 0);
});
test('catalogue contains three categories with six unique products per category', async () => {
  const groups = JSON.parse(await readFile(new URL('../src/plants.json', import.meta.url), 'utf8'));
  assert.equal(groups.length, 3);
  const all = groups.flatMap((group) => group.plants);
  assert.equal(new Set(all.map((item) => item.id)).size, 18);
  for (const group of groups) {
    assert.equal(group.plants.length, 6);
    assert.equal(new Set(group.plants.map((item) => item.name)).size, 6);
    for (const product of group.plants) {
      assert.ok(product.name && product.image && product.description);
      assert.ok(Number.isSafeInteger(product.priceCents) && product.priceCents > 0);
      const image = await readFile(new URL(`../public/${product.image}`, import.meta.url));
      assert.equal(image[0], 0xff);
      assert.equal(image[1], 0xd8);
    }
  }
});
