import styled from "styled-components";

export const Styles = styled.div`

  width: 100%;
  background: #ffffff;


  /* ================= HERO ================= */

  .hero {
    width: 100%;
    height: 230px;

    background: linear-gradient(
      135deg,
      #0868e8,
      #073caa
    );

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    text-align: center;

    color: white;
  }


  .hero h1 {
    font-size: 38px;
    margin: 0 0 15px;
  }


  .hero p {
    width: 600px;
    max-width: 90%;

    font-size: 14px;
    line-height: 1.6;

    margin: 0;

    color: #e8f0ff;
  }


  /* ================= PRODUCTS SECTION ================= */

  .products-section {
    width: 90%;
    max-width: 1200px;

    margin: 0 auto;

    padding: 35px 0 60px;
  }


  /* ================= HEADER ================= */

  .products-header {
    display: flex;

    justify-content: space-between;
    align-items: center;

    margin-bottom: 20px;
  }


  /* ================= CATEGORIES ================= */

  .categories {
    display: flex;
    align-items: center;

    gap: 8px;

    flex-wrap: wrap;
  }


  .categories button {
    border: none;

    background: transparent;

    color: #777;

    padding: 9px 15px;

    border-radius: 20px;

    font-size: 13px;

    cursor: pointer;

    transition: 0.2s;
  }


  .categories button:hover {
    color: #111;
  }


  .categories button.active {
    background: #16a34a;

    color: white;
  }


  /* ================= CONTROLS ================= */

  .products-controls {
    display: flex;

    align-items: center;

    gap: 7px;
  }


  .products-controls select {
    height: 36px;

    padding: 0 12px;

    border: 1px solid #dddddd;

    border-radius: 6px;

    background: white;

    color: #555;

    outline: none;

    font-size: 12px;
  }


  .products-controls > button {
    width: 36px;
    height: 36px;

    border: 1px solid #dddddd;

    background: white;

    border-radius: 6px;

    cursor: pointer;

    display: flex;
    align-items: center;
    justify-content: center;

    color: #777;
  }


  .products-controls > button.view-active {
    background: #16a34a;

    border-color: #16a34a;

    color: white;
  }


  /* ================= COUNT ================= */

  .products-count {
    margin-bottom: 18px;
  }


  .products-count p {
    color: #777;

    font-size: 13px;

    margin: 0;
  }


  /* ================= RESPONSIVE ================= */

  @media (max-width: 900px) {

    .products-header {
      flex-direction: column;

      align-items: flex-start;

      gap: 20px;
    }

  }


  @media (max-width: 600px) {

    .hero {
      height: 200px;
    }


    .hero h1 {
      font-size: 30px;
    }


    .hero p {
      font-size: 12px;
    }


    .products-section {
      width: 94%;
    }

  }`

;