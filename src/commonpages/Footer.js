
import { Link } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  
  FaEnvelope 
} from "react-icons/fa";
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-content">
                        
                    <div className="footer-about">
                        <Link to="/Home" className="footer-logo">
                            <IoHome className="svg" />
                            EstateHub
                        </Link>

                        <p>
                            Find your dream property with EstateHub.
                            Explore the best homes and properties
                            to make your future brighter.
                        </p>

                        <div className="footer-social">

                        <Link to="https://www.facebook.com/"><FaFacebookF /></Link>

<Link to="https://www.instagram.com/"><FaInstagram /></Link>

<Link to="https://www.linkedin.com/"><FaLinkedinIn /></Link>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <Link to="/Home">Home</Link>
                        <Link to="/Aboutus">About Us</Link>
                        <Link to="/Blog">Blog</Link>
                        <Link to="/Service">Services</Link>
                        <Link to="/Contactus">Contact Us</Link>
                    </div>

                    <div className="footer-links">
                        <h3>Properties</h3>
                        <Link to="/Home">Buy Property</Link>
                        <Link to="/Home">Rent Property</Link>
                        <Link to="/Home">Sell Property</Link>
                    </div>

                    <div className="footer-contact">
                        <h3>Contact Us</h3>
                        <p><FaMapMarkerAlt /> Surat, Gujarat, India</p>
                        <p><FaEnvelope /> Email: info@estatehub.com</p>
                        <p><FaPhoneAlt /> Phone: +91 98765 43210</p>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>© 2026 EstateHub. All Rights Reserved.</p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
