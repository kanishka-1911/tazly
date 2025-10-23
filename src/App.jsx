
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import Login from "./pages/Auth/Login.jsx";
import Signup from "./pages/Auth/Signup.jsx";
import Home from "./pages/Home/Home.jsx";
import MyBoards from "./pages/MyBoards/MyBoards.jsx";
import BoardPage from "./pages/Board/BoardPage.jsx";
import PerformancePage from "./pages/Performance/PerformancePage.jsx";
import { loadBoards } from "./features/boards/boardsSlice.js";

function App() {
  const user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();

  // Auto-load boards for logged-in user on app mount / refresh
  useEffect(() => {
    if (user) {
      dispatch(loadBoards(user.username));
    }
  }, [user, dispatch]);

  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Home />} />
        {/* Auth pages */}
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/home" />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/home" />} />

        {/* Protected pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/boards" element={user ? <MyBoards /> : <Navigate to="/login" />} />
        <Route path="/board/:boardId" element={user ? <BoardPage /> : <Navigate to="/login" />} />
        <Route path="/performance" element={user ? <PerformancePage /> : <Navigate to="/login" />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

