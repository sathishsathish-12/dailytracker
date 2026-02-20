
import "./Category.css";
import { FaPlus } from "react-icons/fa";
import { FaTag } from "react-icons/fa";
export default function Category() {
  return (
    <div className="container">
      
      <div className="top-section">
        <button className="add2-btn">
          <FaPlus className="icon1" />
          Add
        </button>
        
      </div>

      <div className="card">
        <div className="empty-box">
          <FaTag className="empty-icon" />
          <h2>No categories</h2>
          <p>Get started by creating a new category.</p>
          <button className="add-category-btn">
            Add Category
          </button>
        

        </div>
      </div>

    </div>
  );
}
