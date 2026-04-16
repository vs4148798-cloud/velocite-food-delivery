import "./Restaurants.css";
import { addToCart } from "../utils/cart";

const restaurants = [
  {
    name: "Burger King",
    desc: "Burgers • 25 mins",
    price: 59.99,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    item: "Whopper Combo"
  },
  {
    name: "Pizza Express",
    desc: "Italian • 35 mins",
    price: 259.99,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    item: "Margherita"
  },
  {
    name: "The Salad Co.",
    desc: "Healthy • 15 mins",
    price: 49.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500",
    item: "Greek Salad"
  },
  {
    name: "Noodle Station",
    desc: "Chinese • 20 mins",
    price: 140.0,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=500",
    item: "Hakka Noodles"
  }
];

export default function Restaurants() {
  return (
    <div className="restaurants-container">
      <h2>Restaurants Near You</h2>

      <div className="restaurant-grid">
        {restaurants.map((res, index) => (
          <div key={index} className="card">

            <img src={res.image} alt={res.name} />

            <div className="card-body">
              <h3>{res.name}</h3>
              <p>{res.desc}</p>

              <div className="card-footer">
                <span className="rating">⭐ {res.rating}</span>
                <span className="price">₹{res.price}</span>
              </div>

              <button
                onClick={() => addToCart(res.item, res.price)}
              >
                Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}