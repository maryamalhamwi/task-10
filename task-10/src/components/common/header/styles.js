import styled from "styled-components";

export const Styles = styled.header`

  width: 100%;
  background: #10101c;
  color: white;

  .header-container {
    width: 92%;
    max-width: 1400px;
    height: 72px;
    margin: auto;

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* Logo */

  .logo {
    font-size: 22px;
    font-weight: bold;
    color: white;
    letter-spacing: 1px;
  }

  /* Navigation */

  nav {
    display: flex;
    align-items: center;
    gap: 25px;
  }

  nav a {
    color: #eeeeee;
    text-decoration: none;
    font-size: 12px;
    font-weight: 600;

    transition: 0.2s;
  }

  nav a:hover {
    color: #20b95a;
  }

  /* Login / Register */

  .auth-buttons {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .auth-buttons a {
    text-decoration: none;
    font-size: 12px;
    font-weight: 600;

    padding: 9px 18px;

    border: 1px solid #303040;
    border-radius: 5px;

    color: white;
  }

  .login {
    background: transparent;
  }

  .register {
    background: #16a34a;
    border-color: #16a34a !important;
  }

  .auth-buttons a:hover {
    opacity: 0.8;
  }`

;