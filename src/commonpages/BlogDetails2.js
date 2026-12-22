import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
function BlogDetails2() {
  return (
    <div className="blog-details-page">
      <div className="blog-details-container">
        <img src={require("../Assets/bgimg1.jpg")} alt="Beautiful residential property" className="blog-details-image"/>
        <div className="blog-details-content">
          <span className="blog-category">REAL ESTATE TRENDS</span>
          <h1>Why Real Estate Is a Popular Investment Choice</h1>
          <p>
            Real estate has become a popular investment option for
            people looking to build long-term financial stability.
            Properties can provide both residential benefits and
            opportunities for future growth.
          </p>

          <h2>1. Long-Term Value</h2>
          <p>
            Property values can increase over time depending on
            location, infrastructure and market conditions.
            Choosing the right property requires research and
            an understanding of the local market.
          </p>

          <h2>2. Rental Income Opportunities</h2>
          <p>
            Residential and commercial properties can provide
            rental income. The demand for rental properties
            often depends on employment opportunities,
            connectivity and nearby facilities.
          </p>

          <h2>3. Growing Infrastructure</h2>
          <p>
            New roads, transport facilities, schools and
            commercial developments can influence the
            attractiveness of an area.
          </p>

          <h2>4. Different Property Options</h2>
          <p>
            Buyers can explore apartments, independent houses,
            villas, commercial spaces and plots according
            to their requirements and financial plans.
          </p>

          <h2>Conclusion</h2>
          <p>
            Real estate offers different opportunities for
            buyers and investors. Understanding market trends,
            researching locations and planning carefully are
            important before making any property decision.
          </p>

          <div className="blog-details-footer">
            <Link to="/Blog" className="back-to-blog">
               Back to Blog <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
export default BlogDetails2;
