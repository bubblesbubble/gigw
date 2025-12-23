import { Link } from "react-router-dom";
import "../style.css";

export default function Landing() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1>Skilled Help,</h1>
        <p>just a tap away.</p>

        <Link to="/login" className="hero-btn primary">
          Sign In
        </Link>

        <Link to="/register" className="hero-btn secondary">
          Create an account
        </Link>
      </div>
    </section>
  );
}
