import AsyncStorage from "@react-native-async-storage/async-storage";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer, { CartState } from "./cartSlice";

const STORAGE_KEY = "reduxactivity2_cart";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

let previousCart: CartState | null = null;

store.subscribe(() => {
  const currentCart = store.getState().cart;
  if (currentCart !== previousCart) {
    previousCart = currentCart;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(currentCart)).catch(
      (error) => {
        console.warn("Unable to persist cart", error);
      },
    );
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
