import { Link } from "react-router-dom";
import bg from "../images/backgroundimage.png";
import "../style.css";

export default function Landing() {
  return (
    <div className="desktop-canvas landing-page">
      <div
        className="auth-screen landing-bg"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="landing-overlay">
          <h1>
            Skilled Help,
            <br />
            <span>just a tap away.</span>
          </h1>

          <Link to="/login" className="landing-btn">
            Sign In
          </Link>

          <Link to="/register" className="landing-link">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
