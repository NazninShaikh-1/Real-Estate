import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import { FaBed, FaBath, FaRulerCombined, FaArrowRight } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
function Home() {
const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,

    arrows: true,

};
    return (
        <div className="home">
            <section className="hero-banner">
                <div className="hero-content">
                    <h1>Find Your Dream Home<br />Discover Your Perfect Place</h1>
                    <p>Explore beautiful properties and find your perfect home with EstateHub.</p>
                </div>
            </section>
            <section className="popular-section">
                <div className="home-container">
                    <div className="popular-heading">
                        <div>
                            <h2>Popular Homes in Surat, Gujarat</h2>
                            <p>The most popular homes in your area</p>
                        </div>
                        <Link to="/Home">
                            See All Properties <FaArrowRight />
                        </Link>
                    </div>
                    <Slider {...settings}>
                        <div className="property-slide">
                            <div className="home-property-card">
                                <div className="home-property-image">
                                    <img src={require("../Assets/bg1.avif")} alt="Modern luxury house" />
                                </div>
                                <div className="home-property-info">
                                    <p className="property-status"><span></span> House for sale</p>
                                    <h3>₹85,00,000</h3>
                                    <div className="home-property-details">
                                        <span><FaBed /> 3 bed</span>
                                        <span><FaBath /> 2 bath</span>
                                        <span><FaRulerCombined /> 1800 sqft</span>
                                    </div>
                                    <p className="property-address">Vesu, Surat, Gujarat</p>
                                    <Link to="/Home" className="viewdetail">View Details <FaArrowRight /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="property-slide">
                            <div className="home-property-card">
                                <div className="home-property-image">
                                    <img src={require("../Assets/bg.avif")} alt="Premium family home" />
                                </div>
                                <div className="home-property-info">
                                    <p className="property-status"><span></span> House for sale</p>
                                    <h3>₹95,00,000</h3>
                                    <div className="home-property-details">
                                        <span><FaBed /> 4 bed</span>
                                        <span><FaBath /> 3 bath</span>
                                        <span><FaRulerCombined /> 2200 sqft</span>
                                    </div>
                                    <p className="property-address">Adajan, Surat, Gujarat</p>
                                    <Link to="/Home" className="viewdetail">View Details <FaArrowRight /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="property-slide">
                            <div className="home-property-card">
                                <div className="home-property-image">
                                    <img src={require("../Assets/bg1.avif")} alt="Modern apartment" />
                                </div>
                                <div className="home-property-info">
                                    <p className="property-status"><span></span> Apartment for sale</p>
                                    <h3>₹55,00,000</h3>
                                    <div className="home-property-details">
                                        <span><FaBed /> 2 bed</span>
                                        <span><FaBath /> 2 bath</span>
                                        <span><FaRulerCombined /> 1200 sqft</span>
                                    </div>
                                    <p className="property-address">Pal, Surat, Gujarat</p>
                                    <Link to="/Home" className="viewdetail">View Details <FaArrowRight /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="property-slide">
                            <div className="home-property-card">
                                <div className="home-property-image">
                                    <img src={require("../Assets/bg.avif")} alt="Elegant modern house" />
                                </div>
                                <div className="home-property-info">
                                    <p className="property-status"><span></span> House for sale</p>
                                    <h3>₹75,00,000</h3>
                                    <div className="home-property-details">
                                        <span><FaBed /> 3 bed</span>
                                        <span><FaBath /> 2 bath</span>
                                        <span><FaRulerCombined /> 1600 sqft</span>
                                    </div>
                                    <p className="property-address">Piplod, Surat, Gujarat</p>
                                    <Link to="/Home" className="viewdetail">View Details <FaArrowRight /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="property-slide">
                            <div className="home-property-card">
                                <div className="home-property-image">
                                    <img src={require("../Assets/bg1.avif")} alt="Luxury residential house" />
                                </div>
                                <div className="home-property-info">
                                    <p className="property-status"><span></span> House for sale</p>
                                    <h3>₹1,20,00,000</h3>
                                    <div className="home-property-details">
                                        <span><FaBed /> 4 bed</span>
                                        <span><FaBath /> 3 bath</span>
                                        <span><FaRulerCombined /> 2500 sqft</span>
                                    </div>
                                    <p className="property-address">City Light, Surat, Gujarat</p>
                                    <Link to="/Home" className="viewdetail">View Details <FaArrowRight /></Link>
                                </div>
                            </div>
                        </div>
                    </Slider>
                </div>
            </section>
            <section className="home-cta">
                <div className="home-container">
                    <div className="cta-content">
                        <div>
                            <span>YOUR PROPERTY JOURNEY STARTS HERE</span>
                            <h2>Ready to Find Your Dream Home?</h2>
                            <p>Explore our latest property listings and discover a place you'll love.</p>
                        </div>
                        <Link to="/Home">
                            Explore Properties <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </section>
            <section className="helpsection">
    <div className="home-container">
        <div className="help">
            <h2>Discover how we can help</h2>
            <button className="hbtn">Buying</button>
            <button className="hbtn">Renting</button>
            <button className="hbtn">Selling</button>
        </div>

        <div className="helpcards">
            <div className="helpseccard">
                <h3>Find out how much you can afford.</h3>
                <p>We'll help you estimate your budget range and make your property search easier.</p>
                <Link to="/Home">Try our affordability calculator</Link>
            </div>

            <div className="helpseccard">
                <h3>Understanding Your Monthly Costs</h3>
                <p>Get an in-depth look at your monthly and closing costs.</p>
                <Link to="/Home">Try our mortgage calculator</Link>
            </div>

            <div className="helpseccard">
                <h3>Get Help With Your Down Payment</h3>
                <p>Explore helpful information about saving for your new home.</p>
                <Link to="/Home">Find down payment help</Link>
            </div>
        </div>
    </div>
</section>
            <section className="uniqsection">
                <div className="uniqcontent">
                    <h3>Unique Homes</h3>
                    <p>Rocket Launches and Twin Rivers: Tour Florida' Most Private 16-Acre Waterfront Oasis</p>
                    <Link to="/Home">Find down payment help</Link>i
                </div>
            </section>

            <section className="news-section">
    <div className="home-container">
        <div className="news-heading">
            <h2>Latest Real Estate News</h2>
            <p>Explore the latest property news, trends and updates.</p>
        </div>

        <div className="news-container">
            <div className="news-card">
                <div className="news-image">
                    <img src={require("../Assets/news1.jpg")} alt="Real estate news" />
                </div>
                <div className="news-content">
                    <h3>TikTok Scammers Are Using Real Home Listings To Con Renters Out...</h3>
                </div>
            </div>

            <div className="news-card">
                <div className="news-image">
                    <img src={require("../Assets/news2.jpg")} alt="Modern house" />
                </div>
                <div className="news-content">
                    <h3>How an Artsy Pennsylvania River Town Became an Architectural...</h3>
                </div>
            </div>

            <div className="news-card">
                <div className="news-image">
                    <img src={require("../Assets/news3.jpg")} alt="Celebrity real estate" />
                </div>
                <div className="news-content">
                    <h3>Hugh Jackman and Ex-Wife Deborra-Lee Furness Sell Their $2...</h3>
                </div>
            </div>

            <div className="news-card">
                <div className="news-image">
                    <img src={require("../Assets/news4.jpg")} alt="Unique homes" />
                </div>
                <div className="news-content">
                    <h3>Can You Guess Where This House Is?</h3>
                </div>
            </div>
        </div>
    </div>
</section>

        </div>


    );
}
export default Home;
