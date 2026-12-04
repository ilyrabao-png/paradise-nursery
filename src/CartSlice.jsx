import { createSlice } from '@reduxjs/toolkit';

// Prices are stored as integer cents so quantity changes never introduce
// floating-point rounding errors into cart totals.
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload: product }) {
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          image: product.image,
          priceCents: product.priceCents,
          quantity: 1,
        });
      }
    },
    removeItem(state, { payload: id }) {
      state.items = state.items.filter((item) => item.id !== id);
    },
    incrementQuantity(state, { payload: id }) {
      const item = state.items.find((entry) => entry.id === id);
      if (item) item.quantity += 1;
    },
    decrementQuantity(state, { payload: id }) {
      const item = state.items.find((entry) => entry.id === id);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    updateQuantity(state, { payload: { id, quantity } }) {
      const item = state.items.find((entry) => entry.id === id);
      if (item && Number.isSafeInteger(quantity) && quantity >= 1) {
        item.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, incrementQuantity, decrementQuantity, updateQuantity } = cartSlice.actions;
export const selectCartItems = (state) => state.cart.items;
export const selectTotalQuantity = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectTotalCost = (state) => state.cart.items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
export default cartSlice.reducer;
