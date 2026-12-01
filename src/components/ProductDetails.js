import React, { useContext, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import { ProductContext } from "./App";

function ProductDetails() {
  const { id } = useParams();
  const history = useHistory();

  const {
    products,
    updateProduct,
    deleteProduct
  } = useContext(ProductContext);

  const product = products.find(
    (p) => String(p.id) === String(id)
  );

  const [formData, setFormData] = useState(
    product || {
      title: "",
      description: "",
      image: "",
      price: ""
    }
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  const isAdminEdit = history.location.pathname.startsWith(
    "/admin/products/"
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    updateProduct({
      ...formData,
      id: product.id,
      price: Number(formData.price)
    });

    history.push("/admin");
  };

  const handleDelete = () => {
    deleteProduct(product.id);
    history.push("/admin");
  };

  if (isAdminEdit) {
    return (
      <div className="edit-form">
        <label>Title</label>
        <input
          className="form-control"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          className="form-control"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <label>Image</label>
        <input
          className="form-control"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />

        <label>Price</label>
        <input
          className="form-control"
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
        />

        <button
          className="btn float-right"
          onClick={handleDelete}
        >
          Delete
        </button>

        <button
          className="btn float-right"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    );
  }

  return (
    <div className="details">
      <img src={product.image} alt={product.title} />

      <div>
        <h2>{product.title}</h2>
        <p>Price: {product.price} Rs</p>
        <p>Desc: {product.description}</p>

        <button
          className="btn"
          onClick={() => history.push("/")}
        >
          Other products
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;