import { Link } from "react-router-dom";
import "../style.css";

export default function Register() {
  return (
    <div className="auth-page">
      <div className="container">
        <div className="left">
          <h1>Create Account</h1>
          <p>Join us now</p>

          <div className="input-box">
            <input type="text" placeholder="Full Name" />
          </div>

          <div className="input-box">
            <input type="email" placeholder="Email" />
          </div>

          <div className="input-box">
            <input type="password" placeholder="Password" />
          </div>

          <button className="login-btn">Sign Up</button>

          <div className="signup">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </div>

        <div className="right"></div>
      </div>
    </div>
  );
}
