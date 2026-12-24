import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const item = state.find((item) => item.id === product.id);

      if (item) {
        item.quantity += 1;
      } else {
        state.push({
          id: product.id,
          name: product.name,
          unitPricePaise: Math.round(Number(product.price) * 100),
          quantity: 1,
        });
      }
    },

    increaseQuantity(state, action) {
      const item = state.find((item) => item.id === action.payload);
      if (item) item.quantity += 1;
    },

    decreaseQuantity(state, action) {
      const item = state.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },

    removeFromCart(state, action) {
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} = cartSlice.actions;

export default cartSlice.reducer;