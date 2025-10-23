import { createSlice } from "@reduxjs/toolkit";

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;

const initialState = {
  user: loggedInUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      users.push(action.payload);
      localStorage.setItem("users", JSON.stringify(users));
    },
    login: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("loggedInUser", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("loggedInUser");
    },
  },
});

export const { signup, login, logout } = authSlice.actions;
export default authSlice.reducer;

