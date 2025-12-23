import bg from "../images/backgroundimage.png";
import subtract from "../images/Subtract.png";
import "../style.css";

export default function LoginMobile() {
  return (
    <div className="desktop-canvas">
      <div className="auth-screen">

        {/* TOP IMAGE */}
        <div
          className="auth-bg"
          style={{ backgroundImage: `url(${bg})` }}
        />

        {/* CURVE */}
        <img src={subtract} alt="curve" className="subtract" />

        {/* BACK ARROW */}
        <div className="back-arrow">←</div>

        {/* FORM */}
        <div className="auth-form">
          <h1>Welcome Back</h1>
          <p>Login to your account</p>

          <input className="auth-input" placeholder="Full Name" />
          <input
            className="auth-input"
            type="password"
            placeholder="••••••"
          />

          <div className="forgot">Forgot Password?</div>

          <button className="auth-btn">Login</button>

          <p className="switch">
            Don&apos;t have an account? <span>Sign up</span>
          </p>
        </div>

      </div>
    </div>
  );
}
