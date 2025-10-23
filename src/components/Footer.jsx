import React from "react";
import "./Footer.css";
import { FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 TaskFlow. All rights reserved.</p>
      <p>Email: tazly@gmail.com</p>

      <div className="social-icons">
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>
        <a href="https://github.com/kanishka-1911" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
      </div>
    </footer>
  );
}

export default Footer;


