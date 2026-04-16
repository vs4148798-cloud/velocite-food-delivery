import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCart } from "../utils/cart";
import "./Header.css";

export default function Header() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    updateCount();
    window.addEventListener("storage", updateCount);
    return () => window.removeEventListener("storage", updateCount);
  }, []);

  function updateCount() {
    setCount(getCart().length);
  }

  return (
    <nav className="navbar">
      <div className="logo">VELOCITE</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/restaurants">Restaurants</Link>

        <Link to="/cart" className="cart">
          Cart🛒
          <span className="badge">{count}</span>
        </Link>

        <Link to="/auth" className="login-btn">
          Login
        </Link>
      </div>
    </nav>
  );
}