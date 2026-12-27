import { createSlice } from "@reduxjs/toolkit";

const initialState = { token: null, userId: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, { payload }) => {
      state.token = payload.token;
      state.userId = payload.userId;
    },
    logout: () => initialState,
  },
  selectors: {
    selectIsLoggedIn: (state) => Boolean(state.token && state.userId),
  },
});

export const { login, logout } = authSlice.actions;
export const { selectIsLoggedIn } = authSlice.selectors;
export default authSlice.reducer;
