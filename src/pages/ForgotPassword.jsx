import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import api from "../api";
import loginBg from "../assets/LOGIN-PAGE BG.jpg";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // STEP 1 - Send OTP
  const sendOTP = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await api.post("/forgot-password/", {
        email,
      });

      setMessage(response.data.detail);
      setStep(2);
    } catch (error) {
      setError(
        error.response?.data?.detail || "Something went wrong."
      );
    }
  };

  // STEP 2 - Verify OTP
  const verifyOTP = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await api.post("/verify-otp/", {
        email,
        otp,
      });

      setMessage(response.data.detail);
      setStep(3);
    } catch (error) {
      setError(
        error.response?.data?.detail || "Invalid OTP."
      );
    }
  };

  // STEP 3 - Reset Password
  const resetPassword = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await api.post("/reset-password/", {
        email,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      setMessage(response.data.detail);

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setError(
        error.response?.data?.detail || "Password reset failed."
      );
    }
  };

  return (
    <div
      className="forgot-page"
      style={{
        backgroundImage: `url(${loginBg})`,
      }}
    >

      <div className="forgot-container">

        {/* LEFT SIDE */}
        <div className="forgot-left">

          <div className="forgot-animation">
            <DotLottieReact
              src="/Login.lottie"
              autoplay
              loop
            />
          </div>

          <h1>Reset Your Password</h1>

          <p>
            Don't worry. We'll help you get back into your account.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="forgot-right">

          <h2>Forgot Password?</h2>

          <p className="forgot-subtitle">
            {step === 1 &&
              "Enter your email to receive a verification code."}

            {step === 2 &&
              "Enter the OTP sent to your email."}

            {step === 3 &&
              "Create a new password for your account."}
          </p>

          {/* SUCCESS MESSAGE */}
          {message && (
            <div className="success-message">
              {message}
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <form onSubmit={sendOTP}>

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                Send OTP
              </button>

            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={verifyOTP}>

              <label>Verification Code</label>

              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength="6"
                required
              />

              <button type="submit">
                Verify OTP
              </button>

            </form>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={resetPassword}>

              <label>New Password</label>

              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />

              <label>Confirm Password</label>

              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <button type="submit">
                Reset Password
              </button>

            </form>
          )}

          <button
            className="back-login-button"
            onClick={() => navigate("/login")}
          >
            Back to Login
          </button>

        </div>

      </div>
    </div>
  );
}