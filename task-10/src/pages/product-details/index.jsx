import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaCube, FaStar, FaCheck } from "react-icons/fa";
import { products } from "../../components/products/productCardGrid";
import { Styles } from "./styles";

const ProductDetails = () => {
  const { id } = useParams();

  const productId = Number(id);

  const product = products.find(function (item) {
    return item.id === productId;
  });

  const [quantity, setQuantity] = useState(1);

  function increaseQuantity() {
    setQuantity(quantity + 1);
  }

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  function addToCart() {
    console.log("Added to cart:", {
      product: product,
      quantity: quantity,
    });
  }

  function buyNow() {
    console.log("Buy Now:", {
      product: product,
      quantity: quantity,
    });
  }

  if (!product) {
    return (
      <Styles>
        <div className="not-found">
          <h1>Product Not Found</h1>
          <p>
            Sorry, we couldn't find the product you're looking for.
          </p>

          <Link to="/products" className="back-button">
            Back to Products
          </Link>
        </div>
      </Styles>
    );
  }

  const relatedProducts = products
    .filter(function (item) {
      return item.id !== product.id;
    })
    .slice(0, 3);

  return (
    <Styles>
      <div className="details-container">

        {/* Back */}
        <Link to="/products" className="back-link">
          ← Back to Products
        </Link>

        {/* Main Product */}
        <div className="product-details">

          {/* Product Image */}
          <div className="product-image">

            <FaCube className="cube-icon" />

            <span className="badge">
              {product.badge}
            </span>

          </div>

          {/* Product Information */}
          <div className="product-info">

            <span className="category">
              {product.category}
            </span>

            <h1>
              {product.name}
            </h1>

            {/* Rating */}
            <div className="rating">

              <span className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </span>

              <span>
                {product.rating} ({product.reviews} reviews)
              </span>

            </div>

            {/* Description */}
            <p className="description">
              {product.description}
            </p>

            {/* Features */}
            <div className="features">

              <p>
                <FaCheck /> High quality product
              </p>

              <p>
                <FaCheck /> Easy to use
              </p>

              <p>
                <FaCheck /> Reliable and secure
              </p>

              <p>
                <FaCheck /> Technical support
              </p>

            </div>

            {/* Price */}
            <div className="price">
              ${product.price}
              <span>/month</span>
            </div>

            {/* Quantity */}
            <div className="quantity-section">

              <span>
                Quantity
              </span>

              <div className="quantity-control">

                <button onClick={decreaseQuantity}>
                  -
                </button>

                <span>
                  {quantity}
                </span>

                <button onClick={increaseQuantity}>
                  +
                </button>

              </div>

            </div>

            {/* Buttons */}
            <div className="actions">

              <button onClick={addToCart}>
                🛒 Add to Cart
              </button>

              <button
                className="buy-button"
                onClick={buyNow}
              >
                Buy Now
              </button>

            </div>

          </div>
        </div>
        {/* Related Products */}
        <div className="related-section">

          <h2>
            Related Products
          </h2>

          <div className="related-products">

            {relatedProducts.map(function (item) {
              return (
                <Link
                  to={`/products/${item.id}`}
                  className="related-card"
                  key={item.id}
                >

                  <div className="related-image">
                    <FaCube className="related-icon" />
                  </div>

                  <div className="related-info">

                    <span>
                      {item.category}
                    </span>

                    <h3>
                      {item.name}
                    </h3>

                    <strong>
                      ${item.price}
                    </strong>

                  </div>

                </Link>
              );
            })}

          </div>
        </div>

      </div>
    </Styles>
  );
};

export default ProductDetails;