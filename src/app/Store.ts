import { configureStore } from "@reduxjs/toolkit";

// reducers
import authReducer from "./features/authSlice";

export const Store = configureStore({
  reducer: authReducer,
});
