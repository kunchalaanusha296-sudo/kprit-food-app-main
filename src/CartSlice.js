
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {

    addToCart: (state, action) => {
      const item = state.find(
        x => x.id === action.payload.id
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    removeFromCart: (state, action) =>
      state.filter(x => x.id !== action.payload),

    decreaseQuantity: (state, action) => {
      const item = state.find(
        x => x.id === action.payload
      );

      if (item) {
        item.quantity -= 1;

        if (item.quantity <= 0) {
          return state.filter(
            x => x.id !== action.payload
          );
        }
      }
    },

    // Added Clear Cart
    clearCart: () => {
      return [];
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  decreaseQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;