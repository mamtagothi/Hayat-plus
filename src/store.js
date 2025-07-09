import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./models/authSlice";
import doctorsReducer from "./models/doctorsSlice"
import opdReducer from "./models/sub admin/opdSlice";
import ipdReducer from "./models/sub admin/ipdSlice";

 const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorsReducer,
    opd: opdReducer,
    ipd: ipdReducer,
  },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Optional: disables warning for non-serializable data
    }),
  devTools: process.env.NODE_ENV !== 'production', // Enable Redux DevTools in development
});

export default store;
