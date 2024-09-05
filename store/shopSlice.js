// /store/shopSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
};

const shopSlice = createSlice({
  name: 'shops',
  initialState,
  reducers: {
    addShop: (state, action) => {
      state.list.push(action.payload);
    },
  },
});

export const { addShop } = shopSlice.actions;
export default shopSlice.reducer;
