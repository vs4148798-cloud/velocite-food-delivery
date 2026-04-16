import { useState } from "react";
import "./Auth.css";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // ✅ SIGNUP
  function handleSignup() {
    if (formData.name.trim() === "") {
      alert("Full name required");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Phone must be 10 digits");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.(com)$/.test(formData.email)) {
      alert("Invalid email");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be 6+ chars");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    alert("Signup successful 🎉");
    setIsLogin(true);
  }

  // ✅ LOGIN
  function handleLogin() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No account found!");
      return;
    }

    if (
      user.email === formData.email &&
      user.password === formData.password
    ) {
      alert("Login successful 🚀");
    } else {
      alert("Invalid credentials");
    }
  }

 return (
  <div className="auth-wrapper">

    <div className="auth-box">

      {/* LEFT IMAGE */}
      <div className="auth-left">
        <div className="overlay">
          <h2>Velocite</h2>
          <p>The fastest way to your favorite food.</p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="auth-right">

        <div className="top">
          <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <span className="close">×</span>
        </div>

        {!isLogin && (
          <>
            <input name="name" placeholder="Full Name" onChange={handleChange} />
            <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          </>
        )}

        <input name="email" placeholder="Email Address" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />

        <button onClick={isLogin ? handleLogin : handleSignup}>
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <p onClick={() => setIsLogin(!isLogin)} className="switch">
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>

      </div>
    </div>

  </div>
);
}