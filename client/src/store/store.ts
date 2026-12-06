import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: { auth: authReducer },
});

// Keep localStorage in sync with the auth state
store.subscribe(() => {
  const { token, email } = store.getState().auth;
  if (token) {
    localStorage.setItem("token", token);
    localStorage.setItem("email", email);
  } else {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;