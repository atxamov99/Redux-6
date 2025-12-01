import { createSlice } from "@reduxjs/toolkit";

const timerSlice = createSlice({
  name: "timer",
  initialState: {
    isRunning: false,
    seconds: 1500,
  },
  reducers: {
    start(state) {
      state.isRunning = true;
    },
    pause(state) {
      state.isRunning = false;
    },
    reset(state) {
      state.isRunning = false;
      state.seconds = 1500;
    },
    tick(state) {
      if (state.seconds > 0) {
        state.seconds -= 1;
      } else {
        state.isRunning = false;
      }
    },
  },
});

export const { start, pause, reset, tick } = timerSlice.actions;
export default timerSlice.reducer;