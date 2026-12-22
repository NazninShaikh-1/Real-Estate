import { Link } from "react-router-dom";
import { IoHome, IoMenu, IoClose } from "react-icons/io5";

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
                    <div className="nav-link desktop-links">
                        <Link to="/Home">Home</Link>
                        <Link to="/Aboutus">About Us</Link>
                        <Link to="/Blog">Blog</Link>
                        <Link to="/Service">Services</Link>
                        <Link to="/Contactus">Contact Us</Link>
                    </div>
                    <div className="nav-button desktop-buttons">
                        <Link to="/Login" className="login-btn">Login</Link>
                        <Link to="/Registration" className="reg-btn">Registration</Link>
                    </div>
                    <input type="checkbox" id="menu-toggle" />
                    <label htmlFor="menu-toggle" className="menu-btn">
                        <IoMenu />
                    </label>
                    <div className="sidebar">
                        <label htmlFor="menu-toggle" className="close-btn">
                            <IoClose />
                        </label>
                        <Link to="/Home">Home</Link>
                        <Link to="/Aboutus">About Us</Link>
                        <Link to="/Blog">Blog</Link>
                        <Link to="/Service">Services</Link>
                        <Link to="/Contactus">Contact Us</Link>
                        <Link to="/Login">Login</Link>
                        <Link to="/Registration">Registration</Link>
                    </div>

                    <label htmlFor="menu-toggle" className="sidebar-overlay"></label>
                </div>
            </div>
        </header>
    );
}

export default Header;
