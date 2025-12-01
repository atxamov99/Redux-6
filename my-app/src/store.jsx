import { configureStore } from "@reduxjs/toolkit";
import timerReducer from "./store/timerSlice";

export const store = configureStore({
  reducer: {
    timer: timerReducer,
  },
});