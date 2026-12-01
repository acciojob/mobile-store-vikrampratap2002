import React, { createContext, useState } from "react";
import {
  BrowserRouter,
  Switch,
  Route,
  Redirect,
  Link
} from "react-router-dom";

import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
import AdminPanel from "./AdminPanel";
import productsData from "../data/products";
import "../styles/App.css";

export const ProductContext = createContext();

function App() {
  const [products, setProducts] = useState(productsData);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now()
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct
      }}
    >
      <BrowserRouter>
        <nav className="navbar">
          <Link to="/">HOME</Link>
          <Link to="/admin">ADMIN</Link>
        </nav>

        <Switch>
          <Route exact path="/" component={ProductList} />

          <Route
            exact
            path="/products/:id"
            component={ProductDetails}
          />

          <Route
            exact
            path="/admin"
            component={AdminPanel}
          />

          <Route
            exact
            path="/admin/products/:id"
            component={ProductDetails}
          />

          <Redirect to="/" />
        </Switch>
      </BrowserRouter>
    </ProductContext.Provider>
  );
}

export default App;