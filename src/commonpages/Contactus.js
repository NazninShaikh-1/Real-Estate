import { Link } from "react-router-dom";
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaClock,
  FaEnvelope 
} from "react-icons/fa";
function Contactus() {
    return (
        <>
            <section className="contact-hero">
                <div className="contact-hero-content">
                    <span>GET IN TOUCH</span>
                    <h1>Contact Us</h1>
                    <p>
                        Have questions about buying or selling a property?
                        We are here to help you with your real estate journey.
                    </p>
                </div>
            </section>

            <section className="contact-section">

                <div className="contact-heading">
                    <span>CONTACT ESTATEHUB</span>
                    <h2>We Would Love To Hear From You</h2>
                    <p>
                        Get in touch with our team for enquiries,
                        assistance or more information.
                    </p>
                </div>

                <div className="contact-container">

                    <div className="contact-info">

                        <h2>Let's Talk</h2>
                        <p>
                            Reach out to us using the contact details below.
                            Our team will be happy to assist you.
                        </p>

                        <div className="contact-info-item">
                            <h3> <FaMapMarkerAlt /> Address</h3>
                            <p>EstateHub Office, Surat, Gujarat, India</p>
                        </div>

                        <div className="contact-info-item">
                            <h3> <FaPhoneAlt /> Phone Number</h3>
                            <p>+91 98765 43210</p>
                        </div>

                        <div className="contact-info-item">
                            <h3><FaEnvelope /> Email Address</h3>
                            <p>info@estatehub.com</p>
                        </div>

                        <div className="contact-info-item">
                            <h3><FaClock /> Working Hours</h3>
                            <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                        </div>

                    </div>

                    <div className="contact-form-container">
                        <h2>Send Us a Message</h2>
                        <p>Fill out the form and we will get back to you.</p>

                        <form className="contact-form">

                            <div className="contact-input-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    placeholder="Enter subject"
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>Message</label>
                                <textarea
                                    rows="5"
                                    placeholder="Write your message here..."
                                    required
                                ></textarea>
                            </div>

                            <button type="submit">Send Message</button>

                        </form>
                    </div>

                </div>
            </section>

            <section className="contact-bottom">
                <h2>Looking for Your Dream Property?</h2>
                <p>
                    Explore our property listings and find a place
                    that feels like home.
                </p>
                
                <Link to="/Home">Explore Properties </Link>
            </section>
        </>
    );
}

export default Contactus;
