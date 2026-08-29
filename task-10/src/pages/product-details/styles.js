import styled from "styled-components";

export const Styles = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #f8f9fc;
  padding: 40px 8%;
  box-sizing: border-box;

  .details-container {
    max-width: 1200px;
    margin: 0 auto;
  }

  /* Back */
  .back-link {
    display: inline-block;
    margin-bottom: 25px;
    color: #555;
    text-decoration: none;
    font-size: 15px;
  }

  .back-link:hover {
    color: #2563eb;
  }

  /* Main Card */
  .product-details {
    display: grid;
    grid-template-columns: 45% 55%;
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.08);
  }

  /* Image */
  .product-image {
    min-height: 500px;
    background: #eef4ff;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .cube-icon {
    font-size: 100px;
  }

  .badge {
    position: absolute;
    top: 25px;
    left: 25px;
    background: #2563eb;
    color: white;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
  }

  /* Info */
  .product-info {
    padding: 45px;
  }

  .category {
    color: #2563eb;
    font-size: 14px;
    font-weight: 600;
  }

  .product-info h1 {
    font-size: 36px;
    color: #1f2937;
    margin: 10px 0 15px;
  }

  /* Rating */
  .rating {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
    color: #666;
  }

  .stars {
    color: #f5b400;
    font-size: 18px;
  }

  /* Description */
  .description {
    color: #666;
    line-height: 1.7;
    font-size: 15px;
    margin-bottom: 25px;
  }

  /* Features */
  .features {
    margin-bottom: 25px;
  }

  .features p {
    margin: 9px 0;
    color: #444;
    font-size: 14px;
  }

  /* Price */
  .price {
    font-size: 32px;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 20px;
  }

  .price span {
    font-size: 14px;
    color: #777;
    font-weight: 400;
  }

  /* Quantity */
  .quantity-section {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 25px;
  }

  .quantity-section > span {
    font-weight: 600;
    color: #333;
  }

  .quantity-control {
    display: flex;
    align-items: center;
    border: 1px solid #ddd;
    border-radius: 8px;
    overflow: hidden;
  }

  .quantity-control button {
    width: 40px;
    height: 40px;
    border: none;
    background: #f5f5f5;
    font-size: 20px;
    cursor: pointer;
  }

  .quantity-control button:hover {
    background: #e5e7eb;
  }

  .quantity-control span {
    width: 45px;
    text-align: center;
    font-weight: 600;
  }

  /* Actions */
  .actions {
    display: flex;
    gap: 12px;
  }

  .actions button {
    padding: 13px 25px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 15px;
    font-weight: 600;
  }

  .actions button:first-child {
    background: #2563eb;
    color: white;
  }

  .buy-button {
    background: #111827;
    color: white;
  }

  /* Related */
  .related-section {
    margin-top: 55px;
  }

  .related-section h2 {
    font-size: 28px;
    color: #1f2937;
    margin-bottom: 25px;
  }

  .related-products {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
  }

  .related-card {
    display: block;
    background: white;
    border-radius: 12px;
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
    transition: 0.2s;
  }

  .related-card:hover {
    transform: translateY(-4px);
  }

  .related-image {
    height: 160px;
    background: #eef4ff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .related-icon {
    font-size: 55px;
  }

  .related-info {
    padding: 18px;
  }

  .related-info span {
    color: #2563eb;
    font-size: 13px;
  }

  .related-info h3 {
    margin: 8px 0;
    font-size: 18px;
    color: #1f2937;
  }

  .related-info strong {
    font-size: 17px;
    color: #111827;
  }
    /* Not Found */
  .not-found {
    text-align: center;
    padding: 100px 20px;
  }

  .not-found h1 {
    color: #1f2937;
  }

  /* Responsive */
  @media (max-width: 800px) {
    padding: 25px 5%;

    .product-details {
      grid-template-columns: 1fr;
    }

    .product-info {
      padding: 30px;
    }

    .related-products {
      grid-template-columns: 1fr;
    }
  }
`;