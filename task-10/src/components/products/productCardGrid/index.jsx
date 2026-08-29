import React, { useEffect } from "react";
import { FaCube, FaStar } from "react-icons/fa";
import { Styles } from "./styles";
import { Link } from "react-router-dom";

export const products = [
  {
    id: 1,
    badge: "Best Seller",
    category: "Software",
    name: "AI Analytics Dashboard",
    description:
      "Real-time analytics powered by machine learning. Monitor KPIs, detect anomalies, and get predictive insights.",
    price: "$299",
    rating: 4.8,
    reviews: 127,
  },
  {
    id: 2,
    badge: "New",
    category: "Robotics",
    name: "RoboArm Pro X1",
    description:
      "Industrial-grade robotic arm with 6 degrees of freedom. Precision control with advanced sensors.",
    price: "$4999",
    rating: 4.7,
    reviews: 88,
  },
  {
    id: 3,
    badge: "Popular",
    category: "AI",
    name: "DataSync Cloud",
    description:
      "Seamlessly sync and manage your data across cloud platforms with secure storage.",
    price: "$49",
    rating: 4.6,
    reviews: 210,
  },
  {
    id: 4,
    badge: "Top Rated",
    category: "AI",
    name: "ML Training Suite",
    description:
      "End-to-end machine learning platform for developing and deploying intelligent models.",
    price: "$199",
    rating: 4.9,
    reviews: 176,
  },
  {
    id: 5,
    badge: "New",
    category: "Hardware",
    name: "SmartSensor Kit",
    description:
      "IoT sensor kit with temperature, humidity, motion and other smart sensors.",
    price: "$149",
    rating: 4.5,
    reviews: 92,
  },
  {
    id: 6,
    badge: "Top Rated",
    category: "Security",
    name: "CyberShield VPN",
    description:
      "Enterprise-grade VPN solution with secure encrypted connections.",
    price: "$79",
    rating: 4.9,
    reviews: 305,
  },
];

function ProductCardGrid({
  viewMode = "grid",
  category = "All",
  onProductsCountChange,
  productsList = products,
}) {
  const filteredProducts = productsList.filter(function (product) {
    if (category === "All") {
      return true;
    }

    return product.category === category;
  });

  useEffect(
    function () {
      if (onProductsCountChange) {
        onProductsCountChange(filteredProducts.length);
      }
    },
    [filteredProducts.length, onProductsCountChange]
  );

  function addToCart(product) {
    console.log(product);
  }

  return (
    <Styles className={viewMode}>
      {filteredProducts.length === 0 ? (
        <div className="empty-message">
          <h2>No products found</h2>

          <p>
            We couldn't find any products in this category.
          </p>
        </div>
      ) : (
        filteredProducts.map(function (product) {
          return (
            <div className="product-card" key={product.id}>
              
              <div className="product-image">
                <span className="badge">
                  {product.badge}
                </span>

                <FaCube className="cube-icon" />
              </div>

              <div className="product-content">
                
                <span className="category">
                  {product.category}
                </span>

                <h2>
                  {product.name}
                </h2>

                <p className="description">
                  {product.description}
                </p>

                <div className="rating">
                  
                  <div className="stars">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>

                  <span>
                    {product.rating} ({product.reviews} reviews)
                  </span>

                </div>

                <div className="card-bottom">
                  
                  <span className="price">
                    {product.price}
                  </span>

                  <div className="actions">
                    
                    <Link
  to={`/products/${product.id}`}
  className="details-button"
>
  View Details
</Link>
                    <button
                      className="cart"
                      onClick={function () {
                        addToCart(product);
                      }}
                    >
                      🛒 Add to Cart
                    </button>

                  </div>

                </div>

              </div>
            </div>
          );
        })
      )}
    </Styles>
  );
}

export default ProductCardGrid;