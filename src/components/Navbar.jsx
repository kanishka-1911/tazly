import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout} from "../features/auth/authSlice.js";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import taskLogo from "../assets/task.jpg";
import profileIcon from "../assets/profile.png";
import { logoutBoards } from "../features/boards/boardsSlice.js";

function Navbar() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);


  const handleLogoClick = () => {
    navigate("/home");
  };
  const handleLogout = () => {
  dispatch(logout());
  dispatch(logoutBoards());
  navigate("/");
};

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo-wrapper" onClick={handleLogout}>
        <img src={taskLogo} alt="Logo" className="logo-img" />
        <span>Tazly</span>
      </div>

      {/* Nav Links */}
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/boards">My Boards</Link>
        <Link to="/performance">Performance</Link>

        {/* Profile Dropdown */}
        <div
          className="profile-dropdown"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <img src={profileIcon} alt="Profile" className="profile-icon" />
          {open && (
            <div className="dropdown">
              <p>{user?.username}</p>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


