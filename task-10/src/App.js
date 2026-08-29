import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/common/header";
import Footer from "./components/common/footer";

import Products from "./pages/products";
import ProductDetails from "./pages/product-details";

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route
          path="/products"
          element={<Products />}
        />
        <Route path="products/:id"
        element={<ProductDetails/>}></Route>

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;