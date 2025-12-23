import bg from "../images/backgroundimage.png";
import subtract from "../images/Subtract.png";
import "../style.css";

export default function RegisterMobile() {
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
          <h1>Register Here</h1>
          <p>Create your new account</p>

          <input className="auth-input" placeholder="Full Name" />
          <input className="auth-input" placeholder="name@gmail.com" />
          <input
            className="auth-input"
            type="password"
            placeholder="••••••"
          />

          <button className="auth-btn">Register</button>

          <p className="switch">
            Already have an account? <span>Log in</span>
          </p>
        </div>

      </div>
    </div>
  );
}
