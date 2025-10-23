import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import boardsReducer from "../features/boards/boardsSlice";

function saveToLocalStorage(state) {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem("taskflow_data", serialized);
  } catch (e) {
    console.warn("Save failed:", e);
  }
}

function loadFromLocalStorage() {
  try {
    const serialized = localStorage.getItem("taskflow_data");
    if (serialized === null) return undefined;
    return JSON.parse(serialized);
  } catch (e) {
    console.warn("Load failed:", e);
    return undefined;
  }
}

const persistedState = loadFromLocalStorage();

const store = configureStore({
  reducer: {
    auth: authReducer,
    boards: boardsReducer,
  },
  // preloadedState: persistedState,
});

store.subscribe(() => {
  saveToLocalStorage({
    auth: store.getState().auth,
    boards: store.getState().boards,
  });
});

export default store;
