import styled from "styled-components";

export const Styles = styled.div`

  width: 100%;

  /* ================= GRID ================= */

  &.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
  }


  .product-card {
    background: white;
    border: 1px solid #eeeeee;
    border-radius: 10px;
    overflow: hidden;
  }


  .product-image {
    height: 160px;
    background: #151522;

    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;
  }


  .badge {
    position: absolute;
    top: 12px;
    left: 12px;

    background: #16a34a;
    color: white;

    padding: 5px 9px;
    border-radius: 5px;

    font-size: 11px;
  }


  .cube-icon {
    font-size: 45px;
    color: #467cff;
  }


  .product-content {
    padding: 18px;
  }


  .category {
    color: #888;
    font-size: 12px;
  }


  h2 {
    margin: 7px 0;

    font-size: 17px;
    color: #222;
  }


  .description {
    color: #777;
    font-size: 12px;
    line-height: 1.6;

    min-height: 40px;
  }


  .rating {
    display: flex;
    align-items: center;
    gap: 8px;

    margin: 12px 0;
  }


  .stars {
    display: flex;
    gap: 2px;

    color: #f2b01e;
    font-size: 12px;
  }


  .rating span {
    font-size: 11px;
    color: #777;
  }


  .card-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }


  .price {
    font-size: 17px;
    font-weight: bold;
    color: #111;
  }


  .actions {
    display: flex;
    gap: 6px;
  }


  button {
    padding: 7px 10px;

    border-radius: 6px;
    font-size: 10px;

    cursor: pointer;
  }


  .details {
    background: white;
    border: 1px solid #ccc;
  }


  .cart {
    background: #16a34a;
    border: 1px solid #16a34a;

    color: white;
  }


  /* ================= LIST ================= */

  &.list {

    display: flex;
    flex-direction: column;
    gap: 18px;

  }


  &.list .product-card {

    display: flex;
    width: 100%;
    min-height: 150px;

  }


  &.list .product-image {

    width: 130px;
    min-width: 130px;
    height: 130px;

    margin: 10px;

    border-radius: 8px;
  }


  &.list .product-content {

    flex: 1;
  }


  &.list .description {
    min-height: auto;
  }


  /* ================= RESPONSIVE ================= */

  @media (max-width: 900px) {

    &.grid {
      grid-template-columns: repeat(2, 1fr);
    }

  }


  @media (max-width: 600px) {

    &.grid {
      grid-template-columns: 1fr;
    }

    &.list .product-card {
      flex-direction: column;
    }

    &.list .product-image {
      width: calc(100% - 20px);
    }

  }
    .empty-message {
  grid-column: 1 / -1;

  width: 100%;

  text-align: center;

  padding: 70px 20px;
}

.empty-message h2 {
  color: #222;
  font-size: 22px;
  margin-bottom: 10px;
}

.empty-message p {
  color: #777;
  font-size: 14px;
}`

;