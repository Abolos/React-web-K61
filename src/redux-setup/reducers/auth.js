import { createSlice, current } from "@reduxjs/toolkit";
const initialState = {
  auth: {
    isAuthenticated: false,
    accessToken: null,
    error: false,
  },
  customer: {
    current: null,
  },
};
const authReducer = createSlice({
  name: "authReducer",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.auth.isAuthenticated = true;
      state.auth.accessToken = action.payload.accessToken;
      state.customer.current = action.payload.customer;
    },
    updateProfile: (state, action) => {},
    logout: (state, action) => {
      state.auth.isAuthenticated = false;
      state.auth.accessToken = null;
      state.auth.error = false;
      state.customer.current = null;
    },
    refreshTokenSuccess: (state, action) => {
      state.auth.accessToken =action.payload.newAccessToken;
    },
  },
});

export default authReducer.reducer;
export const { loginSuccess, updateProfile, logout, refreshTokenSuccess } =
  authReducer.actions;
