import { useEffect, useState } from "react";
import "./Cart.css";
import { getCart, removeItem } from "../utils/cart";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = 2.5;
  const total = subtotal + tax;

  function handleRemove(index) {
    removeItem(index);
    setCart(getCart());
  }

  function checkout() {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Order placed successfully 🎉");
    localStorage.removeItem("cart");
    setCart([]);
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty 🛒</p>
      ) : (
        <div className="cart-layout">

          {/* LEFT - ITEMS */}
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">

                <div>
                  <h4>{item.name}</h4>
                  <p className="desc">Delicious item</p>
                </div>

                <div className="right">
                  <span>₹{item.price}</span>
                  <button onClick={() => handleRemove(index)}>
                    Remove
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* RIGHT - SUMMARY */}
          <div className="summary">
            <h3>Order Summary</h3>

            <div className="row">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="row">
              <span>Delivery</span>
              <span className="free">FREE</span>
            </div>

            <div className="row">
              <span>Tax</span>
              <span>₹{tax}</span>
            </div>

            <hr />

            <div className="row total">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button className="checkout" onClick={checkout}>
              Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}