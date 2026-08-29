import styled from "styled-components";

export const Styles = styled.footer`

  background: #ffffff;
  border-top: 1px solid #eeeeee;

  margin-top: 60px;


  .footer-container {
    width: 90%;
    max-width: 1200px;

    margin: auto;
    padding: 55px 0;

    display: grid;
    grid-template-columns: repeat(4, 1fr);

    gap: 60px;
  }


  .footer-column {
    display: flex;
    flex-direction: column;
  }


  .footer-column h3 {
    font-size: 13px;
    color: #17172a;

    margin-bottom: 20px;
    letter-spacing: 0.5px;
  }


  .footer-column p {
    font-size: 13px;
    color: #777;
    line-height: 1.8;

    margin: 0;
  }


  .footer-column a {
    text-decoration: none;

    font-size: 13px;
    color: #777;

    margin-bottom: 13px;

    transition: 0.2s;
  }


  .footer-column a:hover {
    color: #16a34a;
  }


  /* Newsletter */

  .newsletter p {
    margin-bottom: 15px;
  }


  .subscribe {
    display: flex;

    width: 100%;
    height: 40px;
  }


  .subscribe input {
    flex: 1;

    border: 1px solid #dddddd;
    border-right: none;

    padding: 0 12px;

    outline: none;
  }


  .subscribe button {
    width: 45px;

    border: none;

    background: #16a34a;
    color: white;

    cursor: pointer;
  }


  /* Bottom */

  .footer-bottom {

    width: 90%;
    max-width: 1200px;

    margin: auto;

    padding: 20px 0;

    border-top: 1px solid #eeeeee;

    display: flex;
    justify-content: space-between;
    align-items: center;
  }


  .footer-bottom p {
    font-size: 11px;
    color: #888;
  }


  /* Responsive */

  @media (max-width: 900px) {

    .footer-container {
      grid-template-columns: repeat(2, 1fr);
    }

  }


  @media (max-width: 600px) {

    .footer-container {
      grid-template-columns: 1fr;
      gap: 30px;
    }

    .footer-bottom {
      flex-direction: column;
      gap: 10px;
    }

  }`

;