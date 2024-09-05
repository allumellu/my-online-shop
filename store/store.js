// /store/store.js
import { configureStore } from '@reduxjs/toolkit';
import shopReducer from './shopSlice';
import productReducer from './productSlice';

export const store = configureStore({
  reducer: {
    shops: shopReducer,
    products: productReducer,
  },
});
