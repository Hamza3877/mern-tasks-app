import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type AuthState = { token: string; email: string };

const initialState: AuthState = {
  token: localStorage.getItem("token") ?? "",
  email: localStorage.getItem("email") ?? "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loggedIn(state, action: PayloadAction<AuthState>) {
      state.token = action.payload.token;
      state.email = action.payload.email;
    },
    loggedOut(state) {
      state.token = "";
      state.email = "";
    },
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;
export default authSlice.reducer;