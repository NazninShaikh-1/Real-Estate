
import { Link } from "react-router-dom";
import { IoHome } from "react-icons/io5";


function Header() {
    return (
        <header className="header">
            <div className="container">

                <div className="nav">

                    <div className="logo">
                        <Link to="/Home">
                            <IoHome className="logo-icon" />
                            <span>EstateHub</span>
                        </Link>
                    </div>

                    <div className="nav-link">
                        <Link to="/Home">Home</Link>
                        <Link to="/Aboutus">About Us</Link>
                        <Link to="/Blog">Blog</Link>
                        <Link to="/Service">Services</Link>
                        <Link to="/Contactus">Contact Us</Link>
                    </div>

                    <div className="nav-button">
                        <Link to="/Login" className="login-btn">
                            Login
                        </Link>
                         <Link to="/Registration" className="login-btn">
                            Registration
                        </Link>

                       
                    </div>

                </div>

            </div>
        </header>
    );
}

export default Header;
