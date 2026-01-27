import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import cartReducer from "./reducers/cart";
import authReducer from "./reducers/auth";

const appReducer = combineReducers({
  cart: cartReducer,
  auth: authReducer,
});

// ROOT REDUCER WRAPPER
const rootReducer = (state, action) => {
  // Khi logout thì xoá toàn bộ redux state + persist
  if (action.type === "authReducer/logout") {
    storage.removeItem("persist:root"); //xoá localStorage
    state = undefined; // reset redux
  }
  return appReducer(state, action);
};

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "auth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
export default store;
