import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Craving for more?</h1>
          <p>Discover the best food & drinks near you</p>

          <div className="search-box">
            <input placeholder="Enter delivery location..." />
            <button onClick={() => navigate("/restaurants")}>
              Explore
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories container">
        <h2>What's on your mind?</h2>

        <div className="category-grid">
          <div>🍕 Pizza</div>
          <div>🍔 Burgers</div>
          <div>🍣 Sushi</div>
          <div>☕ Coffee</div>
          <div>🥗 Salads</div>
          <div>🍰 Desserts</div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features container">
        <h2>Why Order with Velocite?</h2>

        <div className="feature">
          ⚡ <div><b>Lightning Fast</b><p>Delivery under 25 mins</p></div>
        </div>

        <div className="feature">
          🛡️ <div><b>Secure Checkout</b><p>Safe payments</p></div>
        </div>

        <div className="feature">
          ⭐ <div><b>Top Rated</b><p>Best restaurants</p></div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      
<section className="testimonials">
  <h2>What our foodies say</h2>

  <div className="testimonial-grid">
    <div className="card">
      <p>
        "Velocite is my go-to for late-night cravings.
        The tracking is incredibly accurate!"
      </p>
      <h4>— Sarah J.</h4>
    </div>

    <div className="card">
      <p>
        "The food always arrives hot. Best delivery
        service in New York, hands down."
      </p>
      <h4>— Mike R.</h4>
    </div>

    <div className="card">
      <p>
        "Easy interface and the deals are actually good.
        Saved $20 this week!"
      </p>
      <h4>— Elena P.</h4>
    </div>
  </div>
</section>

{/* FOOTER */}
<footer className="footer">
  <div className="footer-container">

    <div>
      <h2 className="logo">VELOCITE</h2>
      <p>Your daily dose of deliciousness, delivered fast.</p>
    </div>

    <div>
      <h4>Quick Links</h4>
      <p>About Us</p>
      <p>Partner with Us</p>
      <p>Terms of Service</p>
    </div>

    <div>
      <h4>Contact</h4>
      <p>📧 support@velocite.com</p>
      <p>📍 123 Food Street, NYC</p>
    </div>

  </div>

  <hr />

  <p className="copyright">
    © 2026 Velocite Technologies Ltd.
  </p>
</footer>
    </>
  );
}