
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signup, login } from "../../features/auth/authSlice.js";
import { loadBoards } from "../../features/boards/boardsSlice";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password || !confirm) {
      setError("Fill all fields");
      return;
    }
    if (password !== confirm) {
      setError("Passwords must match");
      return;
    }

    // Save user
    dispatch(signup({ username, password }));

    // Auto-login and load boards
    dispatch(login({ username, password }));
    dispatch(loadBoards(username));
  };

  // Navigate to home as soon as user is logged in
  useEffect(() => {
    if (user) {
      navigate("/home");
    }
  }, [user, navigate]);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <input type="password" placeholder="Confirm Password" value={confirm} onChange={e => setConfirm(e.target.value)} />
          {error && <p className="error">{error}</p>}
          <button type="submit">Sign Up</button>
        </form>
        <p>Already have account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

export default Signup;
