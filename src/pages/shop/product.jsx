import React, { useContext } from "react";
import { ShopContext } from "../../context/shop-context";

export const Product = (props) => {
  const { id, productName, price, productImage } = props.data;

  const { addToCart, removeFromCart, cartItems } = useContext(ShopContext);

  const cartItemCount = cartItems[id] || 0;

  const handleAdd = () => {
    addToCart(id);
    alert(`${productName} has been added to the cart.`);
  };

  const handleDiscard = () => {
    if (cartItemCount > 0) {
      removeFromCart(id);
      alert(`${productName} has been removed from the cart.`);
    } else {
      alert(`${productName} is not in the cart.`);
    }
  };

  return (
    <div className="item-card">
      <img src={productImage} alt={productName} />
      <h3>{productName}</h3>
      <p>₹{price}</p>
      <button onClick={handleAdd}>
        Add to Cart {cartItemCount > 0 && `(${cartItemCount})`}
      </button>
      <br />
      <button
        onClick={handleDiscard}
        style={{
          marginTop: "10px",
          backgroundColor: "#ff4444",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Discard Item
      </button>
    </div>
  );
};
