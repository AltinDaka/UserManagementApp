import { configureStore } from "@reduxjs/toolkit";
import logger from "redux-logger";
import users from "./users.js";

const store = configureStore({
  reducer: {
    users,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

export default store;