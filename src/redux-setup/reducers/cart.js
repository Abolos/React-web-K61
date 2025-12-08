import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  items: [],
};

const cartReducer = createSlice({
  name: "cartReducer",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      let isProductExist = false;
      state.items.map((item) => {
        if (item.prd_id === action.payload.prd_id) {
          isProductExist = true;
          item.qty += Number(action.payload.qty);
        }
      });

      if (!isProductExist) {
        state.items.push(action.payload);
      }
    },

    updateCart: (state, action) => {},

    deleteItemCart: (state, action) => {},
  },
});

export default cartReducer.reducer;
export const { addToCart, updateCart, deleteItemCart } = cartReducer.actions;
