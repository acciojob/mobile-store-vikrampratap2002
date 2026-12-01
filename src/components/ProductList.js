import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "./App";

function ProductList() {
  const { products } = useContext(ProductContext);

  return (
    <div className="products-container">
      {products.map((product) => (
        <div className="product" key={product.id}>
          <div className="product-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="product-info">
            <Link to={`/products/${product.id}`}>
              {product.title}
            </Link>

            <p>
              Price: {product.price}
            </p>

            <button className="btn">
              Buy
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;