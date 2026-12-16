import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
function Service() {
    return (
        <>
            <section className="services-hero">
                <div className="services-hero-content">
                    <span>WHAT WE OFFER</span>
                    <h1>Our Real Estate Services</h1>
                    <p>
                        We provide reliable real estate solutions to help you
                        find, buy, sell and manage your dream property.
                    </p>
                        <Link to="/Home" >Get In Touch</Link>
                </div>
            </section>

            <section className="services-section">
                <div className="services-heading">
                    <span>OUR SERVICES</span>
                    <h2>What We Do For You</h2>
                    <p>
                        Making your property journey simple, smooth and successful.
                    </p>
                </div>

                <div className="services-container">

                    <div className="service-card">
                        <div className="service-number">01</div>
                        <h3>Buy a Property</h3>
                        <p>
                            Find your ideal home or investment property
                            from our collection of available properties.
                        </p>
                        
                        <Link to="/Home" >Explore Properties<FaArrowRight/></Link>
                    </div>

                    <div className="service-card">
                        <div className="service-number">02</div>
                        <h3>Sell a Property</h3>
                        <p>
                            List your property and connect with potential
                            buyers to get the right value for your property.
                        </p>
                        
                        <Link to="/Home" >List Your Property<FaArrowRight/></Link>
                    </div>

                    <div className="service-card">
                        <div className="service-number">03</div>
                        <h3>Property Consultation</h3>
                        <p>
                            Get helpful guidance and information to make
                            confident real estate decisions.
                        </p>
                        
                        <Link to="/Home" >Learn More<FaArrowRight/></Link>
                    </div>

                    <div className="service-card">
                        <div className="service-number">04</div>
                        <h3>Property Management</h3>
                        <p>
                            Manage your property information, listings
                            and enquiries through our platform.
                        </p>
                        <Link to="/Home" >Learn More<FaArrowRight/></Link>

                    </div>

                    <div className="service-card">
                        <div className="service-number">05</div>
                        <h3>Property Listings</h3>
                        <p>
                            Browse different property listings with
                            useful details, images and pricing information.
                        </p>
                        
                        <Link to="/Home" >View Listings<FaArrowRight/></Link>
                    </div>

                    <div className="service-card">
                        <div className="service-number">06</div>
                        <h3>Customer Support</h3>
                        <p>
                            Get assistance with your property enquiries
                            and receive support throughout your journey.
                        </p>
                        
                        <Link to="/Home" >Contact Us<FaArrowRight/></Link>
                    </div>

                </div>
            </section>

            <section className="why-services">
                <div className="why-services-image">
                    <img
                         src={require("../Assets/bgimg2.jpg")} 
                        alt="Modern property interior"
                    />
                </div>

                <div className="why-services-content">
                    <span>WHY ESTATEHUB</span>
                    <h2>Your Trusted Partner in Real Estate</h2>
                    <p>
                        We aim to make buying and selling properties easier
                        by providing a simple and user-friendly platform.
                    </p>

                    <div className="why-item">
                        <h3>Easy Property Search</h3>
                        <p>Explore property listings in one convenient place.</p>
                    </div>

                    <div className="why-item">
                        <h3>Simple Communication</h3>
                        <p>Connect with property owners through enquiries.</p>
                    </div>

                    <div className="why-item">
                        <h3>User-Friendly Platform</h3>
                        <p>Enjoy a smooth and simple property browsing experience.</p>
                    </div>
                </div>
            </section>

            <section className="how-services">
                <div className="services-heading">
                    <span>HOW IT WORKS</span>
                    <h2>Start Your Property Journey</h2>
                </div>

                <div className="how-container">
                    <div className="how-card">
                        <span>01</span>
                        <h3>Create Your Account</h3>
                        <p>Register as a buyer or seller to get started.</p>
                    </div>

                    <div className="how-card">
                        <span>02</span>
                        <h3>Explore Properties</h3>
                        <p>Browse available properties and view their details.</p>
                    </div>

                    <div className="how-card">
                        <span>03</span>
                        <h3>Send An Enquiry</h3>
                        <p>Connect with property owners and express your interest.</p>
                    </div>
                </div>
            </section>

            <section className="services-cta">
                <h2>Ready to Find Your Perfect Property?</h2>
                <p>
                    Let EstateHub help you take the next step in your property journey.
                </p>
                
                <Link to="/Home" >Contact Us</Link>
            </section>
        </>
    );
}

export default Service;
