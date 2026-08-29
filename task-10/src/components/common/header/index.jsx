import React from "react";
import { Link } from "react-router-dom";
import { Styles } from "./styles";

function Header() {
  return (
    <Styles>
      <div className="header-container">

        {/* Logo */}
        <div className="logo">
          DKUST
        </div>

        {/* Navigation */}
        <nav>
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/portfolio">PORTFOLIO</Link>
          <Link to="/products">PRODUCTS</Link>
          <Link to="/services">SERVICES</Link>
          <Link to="/blog">BLOG</Link>
          <Link to="/resources">RESOURCES</Link>
          <Link to="/quiz">QUIZ</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>

        {/* Buttons */}
        <div className="auth-buttons">
          <Link to="/login" className="login">
            LOGIN
          </Link>

          <Link to="/register" className="register">
            REGISTER
          </Link>
        </div>

      </div>
    </Styles>
  );
}

export default Header;