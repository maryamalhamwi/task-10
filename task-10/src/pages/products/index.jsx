import React, { useState } from "react";
import { FaThLarge, FaList } from "react-icons/fa";

import { Styles } from "./styles";
import ProductCardGrid from "../../components/products/productCardGrid";

function Products() {

  const [viewMode, setViewMode] = useState("grid");

  
  const [category, setCategory] = useState("All");

  
  const [productsCount, setProductsCount] = useState(6);


  return (
    <Styles>


      <section className="hero">

        <h1>
          Our Products
        </h1>

        <p>
          Explore our range of software, AI tools, hardware kits,
          and robotics solutions built for modern teams.
        </p>

      </section>



      <section className="products-section">



        <div className="products-header">



          <div className="categories">

            <button
              className={category === "All" ? "active" : ""}
              onClick={function () {
                setCategory("All");
              }}
            >
              All
            </button>


            <button
              className={category === "Software" ? "active" : ""}
              onClick={function () {
                setCategory("Software");
              }}
            >
              Software
            </button>


            <button
              className={category === "AI" ? "active" : ""}
              onClick={function () {
                setCategory("AI");
              }}
            >
              AI
            </button>


            <button
              className={category === "Hardware" ? "active" : ""}
              onClick={function () {
                setCategory("Hardware");
              }}
            >
              Hardware
            </button>


            <button
              className={category === "Robotics" ? "active" : ""}
              onClick={function () {
                setCategory("Robotics");
              }}
            >
              Robotics
            </button>


            <button
              className={category === "Security" ? "active" : ""}
              onClick={function () {
                setCategory("Security");
              }}
            >
              Security
            </button>

          </div>



          <div className="products-controls">


            <select>

              <option>
                Sort: Default
              </option>

              <option>
                Price: Low to High
              </option>

              <option>
                Price: High to Low
              </option>

              <option>
                Rating
              </option>

            </select>



            <button
              className={
                viewMode === "grid"
                  ? "view-active"
                  : ""
              }
              onClick={function () {
                setViewMode("grid");
              }}
            >
              <FaThLarge />
            </button>



            <button
              className={
                viewMode === "list"
                  ? "view-active"
                  : ""
              }
              onClick={function () {
                setViewMode("list");
              }}
            >
              <FaList />
            </button>

          </div>

        </div>



        <div className="products-count">

          <p>
            {productsCount} products found
          </p>

        </div>



        <ProductCardGrid
          viewMode={viewMode}
          category={category}
          onProductsCountChange={setProductsCount}
        />


      </section>
      </Styles>
  );
}

export default Products;