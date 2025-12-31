import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import PaymentButton from "./PaymentButton";

const sampleProduct = {
  _id: "68df7ebbb4ea25867a33e16c",
  title: "test_mobile_phone",
  description: "test_description",
  image:
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
  price: { amount: 12999, currency: "INR" },
};

const formatPrice = (p) => {
  try {
    const amt = p?.amount ?? 0;
    const cur = p?.currency ?? "INR";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: cur,
    }).format(amt / 100);
  } catch {
    return `${p?.amount ?? 0} ${p?.currency ?? ""}`;
  }
};

const App = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products/get-item")
      .then((response) => {
        setProduct(response.data.product || sampleProduct);
      })
      .catch(() => {
        // fallback to sample product if backend not reachable
        setProduct(sampleProduct);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleBuyNow = async () => {
    setProcessing(true);
    try {
      // placeholder: replace with real checkout call
      console.log("Buying", product?._id || sampleProduct._id);
      // simulate short delay
      await new Promise((r) => setTimeout(r, 900));
      alert(
        `Proceeding to payment for ${
          product?.title ?? sampleProduct.title
        } — ${formatPrice(product?.price ?? sampleProduct.price)}`
      );
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="loader">Loading product…</div>
      </div>
    );
  }

  const p = product ?? sampleProduct;

  return (
    <div className="page">
      <div className="card">
        <div className="media">
          <img src={p.image} alt={p.title} className="product-image" />
          <div className="price-badge">{formatPrice(p.price)}</div>
        </div>

        <div className="content">
          <h2 className="title">{p.title}</h2>
          <p className="description">{p.description}</p>

          <div className="meta">
            <span className="id">#{(p._id || "").slice(0, 8)}</span>
            <div className="actions">
              <button
                className="btn ghost"
                onClick={() =>
                  navigator.clipboard?.writeText(window.location.href)
                }
                title="Share"
              >
                Share
              </button>
              <PaymentButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
