import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;

    setProduct(null);
    setError("");

    api.get(`/products/${id}`)
      .then(({ data }) => {
        if (active) setProduct(data);
      })
      .catch((err) => {
        if (!active) return;

        setError(
          err.response?.status === 404
            ? "Product not found."
            : "Could not load the product. Please try again."
        );
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (error) {
    return (
      <>
        <p role="alert">{error}</p>
        <Link to="/products">Back to products</Link>
      </>
    );
  }

  if (!product) return <p>Loading product…</p>;
  <button 
  type="button"
  className="view-btn"
  onClick={() => dispatch(addToCart(product))}>
    Add to Cart
  </button>

  return (
    <div className="details">
      <img src={product.image} alt={product.name} />
      <h1>{product.name}</h1>
      <p>Brand: {product.brand}</p>
      <p>Category: {product.category}</p>
      <p>Rating: {product.rating}</p>
      <p>₹{Number(product.price).toFixed(2)}</p>
      <button 
    type="button"
    className="view-btn"
    onClick={() => dispatch(addToCart(product))}>
      Add to Cart
    </button>
      <Link to="/products">Back to products</Link>
    </div>
  );
}