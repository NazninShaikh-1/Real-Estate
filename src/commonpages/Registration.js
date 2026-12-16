import { Link } from "react-router-dom";
function Registration() {
    return (
        <div className="registration-page">
            <div className="registration-container">

                <div className="registration-left">
                    <span>WELCOME TO ESTATEHUB</span>
                    <h1>Find Your Dream Property Today.</h1>
                    <p>
                        Create your account and explore a world of properties.
                        Whether you want to buy or sell, EstateHub makes your
                        property journey simple and convenient.
                    </p>
                    <Link to="/aboutus">Learn More</Link>
                </div>

                <div className="registration-right">
                    <span>GET STARTED</span>
                    <h2>Create Account</h2>
                    <p className="registration-subtitle">
                        Please fill in your details to register.
                    </p>

                    <form className="registration-form">

                        <div className="registration-row">
                            <div className="registration-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="registration-field">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    required
                                />
                            </div>
                        </div>

                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                        />

                        <label>User Type</label>
                        <select required defaultValue="">
                            <option value="" disabled>Select user type</option>
                            <option value="buyer">Buyer</option>
                            <option value="seller">Seller</option>
                        </select>

                        <div className="registration-row">
                            <div className="registration-field">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter password"
                                    required
                                />
                            </div>

                            <div className="registration-field">
                                <label>Confirm Password</label>
                                <input
                                    type="password"
                                    placeholder="Confirm password"
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="registration-button">
                            Create Account
                        </button>

                    </form>

                    <p className="registration-login">
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Registration;
