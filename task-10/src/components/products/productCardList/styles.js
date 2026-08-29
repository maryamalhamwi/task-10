import styled from "styled-components";

export const Styles = styled.div`
  width: 100%;

  .product-card-list {
    position: relative;
    display: flex;
    width: 100%;
    background: white;
    border: 1px solid #eeeeee;
    border-radius: 12px;
    overflow: hidden;
    min-height: 170px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .product-image {
    width: 200px;
    min-width: 200px;
    background: #151522;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .product-image div {
    font-size: 50px;
  }

  .badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: #16a34a;
    color: white;
    padding: 5px 10px;
    border-radius: 5px;
    font-size: 11px;
    z-index: 2;
  }

  .product-content {
    flex: 1;
    padding: 22px;
  }

  .category {
    color: #888;
    font-size: 12px;
  }

  h3 {
    margin: 7px 0;
    font-size: 19px;
    color: #222;
  }

  p {
    color: #777;
    font-size: 13px;
    line-height: 1.6;
  }

  .rating {
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 12px 0;
  }

  .rating svg {
    color: #f2b01e;
    font-size: 13px;
  }

  .rating span {
    font-size: 11px;
    color: #777;
  }

  .product-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
  }

  .product-bottom strong {
    font-size: 18px;
    color: #111;
  }

  @media (max-width: 600px) {
    .product-card-list {
      flex-direction: column;
    }

    .product-image {
      width: 100%;
      height: 160px;
    }
  }`
;