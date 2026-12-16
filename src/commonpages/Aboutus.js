import { Link } from "react-router-dom";

function Aboutus() {
    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="about-hero-content">
                    <h1>About Us</h1>
                    <h3>Building Better Living, Together</h3>
                </div>
            </section>
            <section className="who-we-are">
                <div className="who-content">
                    <h2>Who We Are</h2>
                    <p>
                        EstateHub is a modern real estate platform dedicated
                        to helping you find, buy, sell, and invest in the
                        perfect property. With a commitment to transparency,
                        innovation, and customer satisfaction, we make the
                        real estate journey simple and rewarding.
                    </p>
                    <Link to="/Home" className="about-btn">Learn More</Link>
                </div>

                <div className="who-image">
                    <img
                        src={require("../Assets/bgimg2.jpg")} 
                        alt="Modern luxury home"
                    />
                </div>
            </section>

            <section className="mission-vision">
                <div className="mission-box">
                    <h3>Our Mission</h3>
                    <p>
                        To make buying, selling, and renting properties
                        simple, transparent, and accessible for everyone.
                    </p>
                </div>

                <div className="mission-box">
                    <h3>Our Vision</h3>
                    <p>
                        To become a trusted real estate platform that
                        connects people with the right properties.
                    </p>
                </div>
            </section>


            <section className="achievements">
                <div className="achievement-heading">
                    <h2>Our Achievements</h2>
                    <p>Growing with trust and customer satisfaction.</p>
                </div>

                <div className="achievement-item">
                    <div>
                        <h3>500+</h3>
                        <p>Properties Listed</p>
                    </div>

                    <div>
                        <h3>300+</h3>
                        <p>Happy Clients</p>
                    </div>

                    <div>
                        <h3>100+</h3>
                        <p>Properties Sold</p>
                    </div>

                    <div>
                        <h3>50+</h3>
                        <p>Trusted Agents</p>
                    </div>
                </div>
            </section>


            
            <section className="why-choose">
                <h2>Why Choose EstateHub?</h2>
                <p className="why-subtitle">
                    Making your property journey easier and more reliable.
                </p>

                <div className="why-cards">
                    <div className="why-card">
                        <h3>Trusted Properties</h3>
                        <p>
                            Explore property listings with clear and
                            helpful information.
                        </p>
                    </div>

                    <div className="why-card">
                        <h3>Easy Process</h3>
                        <p>
                            Find and connect with property owners
                            through a simple process.
                        </p>
                    </div>

                    <div className="why-card">
                        <h3>Customer Support</h3>
                        <p>
                            We aim to make every step of your property
                            journey smooth and convenient.
                        </p>
                    </div>
                </div>
            </section>

            <section className="about-cta">
                <h2>Ready to Find Your Dream Property?</h2>
                <p>
                    Start your property journey with EstateHub today.
                </p>
           
                <Link to="/Contactus" className="about-btn"> Contact Us </Link>
            </section>

        </div>
    );
}

export default Aboutus;
