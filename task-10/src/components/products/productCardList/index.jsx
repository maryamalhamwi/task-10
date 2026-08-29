import React from "react";
import { FaStar } from "react-icons/fa";
import { Styles } from "./styles";
import { Link } from "react-router-dom";
import CustomButton from "../../common/customButton";

function ProductCardList(props) {
  const { product, onAddToCart } = props;

  return (
    <Styles>
      <div className="product-card-list">

        {product.badge && (
          <span className="badge">{product.badge}</span>
        )}

        <div className="product-image">
          <div>📦</div>
        </div>

        <div className="product-content">

          <span className="category">
            {product.category}
          </span>

          <h3>{product.name}</h3>

          <p>{product.description}</p>

          <div className="rating">
            <FaStar />
            <span>{product.rating}</span>
            <span>({product.reviewsCount})</span>
          </div>

          <div className="product-bottom">
            <strong>${product.price}/mo</strong>

            <CustomButton
              label="Add to Cart"
              onClickFunction={function () {
                onAddToCart(product);
              }}
            />
          </div>

        </div>
      </div>
    </Styles>
  );
}

export default ProductCardList;