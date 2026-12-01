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
  setProducts((prevProducts) =>
    prevProducts.map((product) =>
      product.id === updatedProduct.id ? updatedProduct : product
    )
  );
};

const deleteProduct = (productId) => {
  setProducts((prevProducts) =>
    prevProducts.filter((product) => product.id !== productId)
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
  path="/admin/products/:id"
  render={(props) => (
    <ProductDetails
      {...props}
      updateProduct={updateProduct}
      deleteProduct={deleteProduct}
    />
  )}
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