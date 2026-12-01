import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "./App";

function AdminPanel() {
  const { products, addProduct } = useContext(ProductContext);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    price: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAdd = (e) => {
    e.preventDefault();

    addProduct({
      ...formData,
      price: Number(formData.price)
    });

    setFormData({
      title: "",
      description: "",
      image: "",
      price: ""
    });

    setShowForm(false);
  };

  return (
    <div className="admin-container">
      <button
        className="btn"
        onClick={() => setShowForm(!showForm)}
      >
        Add Product
      </button>

      {showForm && (
        <form onSubmit={handleAdd}>
          <input
            className="form-control"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            className="form-control"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            className="form-control"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <input
            className="form-control"
            name="price"
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn">
            Add
          </button>
        </form>
      )}

      <div className="admin-products">
        {products.map((product) => (
          <Link
            to={`/admin/products/${product.id}`}
            className="admin-product"
            key={product.id}
          >
            <img src={product.image} alt={product.title} />
            <span>{product.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default AdminPanel;