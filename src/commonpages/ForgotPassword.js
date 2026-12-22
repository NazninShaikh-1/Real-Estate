import { Link } from "react-router-dom";
function ForgotPassword() {
    return (
        <div className="forgot-page">
            <div className="forgot-box">
                <span className="forgot-subtitle">YOUR ACCOUNT</span>
                <h1>Forgot Password?</h1>
                <p className="forgot-text">
                    Don't worry! Enter your registered email address
                    to reset your password.
                </p>
                <div className="forgot-form">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                    />
                    <button type="button">
                        Send Reset Link
                    </button>
                </div>
                <div className="forgot-footer">
                    <Link to="/login">
                        <i className="fa-solid fa-arrow-left"></i>
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
}
export default ForgotPassword;
