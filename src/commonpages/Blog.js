import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
function Blog() {
    return (
        <>
            <section className="blog-hero">
                <div className="blog-hero-content">
                    <p>ESTATEHUB JOURNAL</p>
                    <h1>Our Latest Blogs</h1>
                    <p>
                        Explore real estate insights, property guides and tips
                        to help you make better property decisions.
                    </p>
                </div>
            </section>

            <section className="blog-section">
                <div className="blog-heading">
                    <div>
                        <span>LATEST ARTICLES</span>
                        <h2>Explore Our Blogs</h2>
                    </div>
                    <p>
                        Discover useful information about buying, selling
                        and investing in properties.
                    </p>
                </div>

                <div className="featured-blog">
                    <div className="featured-image">
                        <img
                            src={require("../Assets/bgimg2.jpg")} 
                            alt="Modern house"
                        />
                    </div>

                    <div className="featured-content">
                        <span>PROPERTY GUIDE</span>
                        <h2>How to Choose the Perfect Home for Your Family</h2>
                        <p>
                            Finding your dream home is an important decision.
                            Learn about the key factors to consider before
                            purchasing your next property.
                        </p>
                        <small>December 10, 2026 · 5 min read</small>
                        <Link to="/Home">Read More <FaArrowRight /></Link>
                    </div>
                </div>

                <div className="blog-grid">

                    <div className="blog-card">
                        <img
                            src={require("../Assets/bgimg.jpg")} 
                            alt="Modern interior"
                        />
                        <div className="blog-card-content">
                            <span>HOME DESIGN</span>
                            <h3>Modern Interior Design Ideas for Your Dream Home</h3>
                            <p>
                                Discover simple and beautiful ways to make
                                your living space comfortable and stylish.
                            </p>
                            <div className="blog-card-footer">
                                <small>December 08, 2026</small>
                                
                                 <Link to="/BlogDetails1">Read More <FaArrowRight /></Link>
                            </div>
                        </div>
                    </div>

                    <div className="blog-card">
                        <img
                            src={require("../Assets/bgimg1.jpg")} 
                            alt="Beautiful property"
                        />
                        <div className="blog-card-content">
                            <span>BUYING GUIDE</span>
                            <h3>Important Things to Check Before Buying a Property</h3>
                            <p>
                                Understand the important details you should
                                check before making a property investment.
                            </p>
                            <div className="blog-card-footer">
                                <small>December 05, 2026</small>
                                <Link to="/BlogDetails2">Read More <FaArrowRight /></Link>
                            </div>
                        </div>
                    </div>

                    <div className="blog-card">
                        <img
                            src={require("../Assets/bgimg3.jpg")} 
                            alt="City buildings"
                        />
                        <div className="blog-card-content">
                            <span>REAL ESTATE TRENDS</span>
                            <h3>Why Real Estate Is a Popular Investment Choice</h3>
                            <p>
                                Explore the benefits of property investment
                                and understand the real estate market.
                            </p>
                            <div className="blog-card-footer">
                                <small>December 02, 2026</small>
                                <Link to="/BlogDetails3">Read More <FaArrowRight /></Link>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            <section className="blog-cta">
                <h2>Stay Updated With EstateHub</h2>
                <p>
                    Get the latest property news, guides and real estate insights.
                </p>
                
                <Link to="/Contactus">Contact Us </Link>
            </section>
        </>
    );
}

export default Blog;
