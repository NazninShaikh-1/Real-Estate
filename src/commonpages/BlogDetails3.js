import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
function BlogDetails3() {
  return (
    <div className="blog-details-page">
      <div className="blog-details-container">
        <img src={require("../Assets/bgimg3.jpg")}  alt="Modern residential property" className="blog-details-image"/>
        <div className="blog-details-content">
          <span className="blog-category">PROPERTY TIPS</span>
          <h1>Tips for Choosing the Perfect Home</h1>
          <p>
            Finding the perfect home is an exciting journey.
            However, choosing the right property requires
            careful planning, research and consideration
            of your daily needs.
          </p>
          <h2>1. Identify Your Requirements</h2>
          <p>
            Before starting your search, decide how many
            bedrooms, bathrooms and other facilities you
            need. Consider your family size and lifestyle.
          </p>

          <h2>2. Choose the Right Neighborhood</h2>
          <p>
            Look for a neighborhood that offers convenient
            access to schools, hospitals, shopping centers
            and public transportation.
          </p>

          <h2>3. Compare Different Properties</h2>
          <p>
            Explore different properties and compare their
            prices, locations, sizes and facilities.
            This helps you understand your available options.
          </p>

          <h2>4. Consider Future Needs</h2>
          <p>
            Think about your future requirements when
            selecting a home. A suitable property should
            provide enough space and convenience as
            your needs change.
          </p>
          <h2>Conclusion</h2>
          <p>
            Choosing the perfect home is about finding
            the right balance between location, comfort,
            facilities and budget. Take your time and
            make a well-informed decision.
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
export default BlogDetails3;
