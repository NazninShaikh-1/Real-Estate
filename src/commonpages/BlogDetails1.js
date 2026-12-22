import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
function BlogDetails1() {
  return (
    <div className="blog-details-page">
      <div className="blog-details-container">

        <img
          src={require("../Assets/bgimg.jpg")}
          alt="City buildings at night"
          className="blog-details-image"
        />

        <div className="blog-details-content">
          <span className="blog-category">BUYING GUIDE</span>

          <h1>Important Things to Check Before Buying a Property</h1>

          <p>
            Buying a property is one of the most important financial
            decisions in life. Whether you are purchasing your first
            home or investing in real estate, it is important to
            understand every detail before making a decision.
          </p>

          <h2>1. Check the Location</h2>
          <p>
            Location plays an important role in determining the value
            of a property. Check nearby schools, hospitals, markets,
            transportation facilities and other essential services.
            A well-connected location can make everyday life easier
            and improve the property's future value.
          </p>

          <h2>2. Verify Legal Documents</h2>
          <p>
            Always check the ownership documents, property title,
            building approvals and other necessary legal papers.
            Proper document verification helps avoid unexpected
            problems during or after the purchase.
          </p>

          <h2>3. Inspect the Property Condition</h2>
          <p>
            Carefully inspect the construction quality, walls,
            flooring, plumbing, electrical systems and overall
            maintenance. Make sure the property meets your
            expectations.
          </p>

          <h2>4. Understand Your Budget</h2>
          <p>
            Consider the property price, registration charges,
            taxes, maintenance costs and other additional expenses.
            Planning your budget properly helps you make a
            comfortable financial decision.
          </p>

          <h2>Conclusion</h2>
          <p>
            Buying a property requires proper research and planning.
            By checking the location, legal documents, property
            condition and budget, you can make a more informed
            decision and choose a property that suits your needs.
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

export default BlogDetails1;
