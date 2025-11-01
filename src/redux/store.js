import { configureStore } from "@reduxjs/toolkit";
import restaurentReducer from "./restaurentSlice";

const store = configureStore({
  reducer: {
    restaurent: restaurentReducer, // 👈 key name must match selector
  },
});

export default store;
