import { Link } from "react-router-dom";
function Login() {
    return (
        <section className="login-page">
            <div className="login-container">
                <div className="login-left">
                    <div className="login-left-content">
                        <span>WELCOME TO ESTATEHUB</span>
                        <h1>Find Your Place. Build Your Future.</h1>
                        <p>
                            Sign in to explore properties, manage your listings
                            and connect with property owners.
                        </p>
                        <Link to="/Home">Explore Properties</Link>
                    </div>
                </div>
                <div className="login-right">
                    <div className="login-form-container">
                        <div className="login-heading">
                            <span>YOUR ACCOUNT</span>
                            <h2>Welcome Back!</h2>
                            <p className="loginpar">Please enter your details to sign in.</p>
                        </div>
                        <form className="login-form">
                            <div className="login-input-group">
                                <label className="lbl">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                            <div className="login-input-group">
                                <label className="lbl">Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                            <div className="login-options">
                                <label>
                                    <input type="checkbox" />
                                    Remember me
                                </label>
                                <Link to="/ForgotPassword">
                                    Forgot Password?
                                </Link>
                            </div>
                            <button type="submit" className="login-button">
                                Login
                            </button>
                        </form>
                        <div className="login-register">
                            <p>
                                Don't have an account?
                                <Link to="/Registration"> Create Account</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Login;
