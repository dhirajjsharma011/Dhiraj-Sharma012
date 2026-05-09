import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import '../Admincss/FoodMenu.css';
import { CATEGORY_NAME_MAP } from "../data/categories";

const API_BASE_URL = "http://localhost:5533";

const buildImageUrl = (imagePath) => {
  if (!imagePath) return "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80";
  if (imagePath.startsWith("http")) return imagePath;
  return `${API_BASE_URL}${imagePath}`;
};

const FoodMenu = () => {
  const [foodList, setFoodList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchFoodData = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/show-food`);
      setFoodList(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchFoodData();
  }, []);

  const categories = useMemo(() => {
    return ["all", ...new Set(foodList.map((item) => item.category).filter(Boolean))];
  }, [foodList]);

  const filteredFoods = useMemo(() => {
    return foodList
      .filter((item) => selectedCategory === "all" ? true : item.category === selectedCategory)
      .filter((item) => item.itemName.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [foodList, selectedCategory, searchTerm]);

  const handleDeleteFood = async (itemId) => {
    if(window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`${API_BASE_URL}/api/food/${itemId}`);
        fetchFoodData();
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <div className="fm-page-wrapper">
      <div className="fm-header-section">
        <h1 className="fm-title-large">Food menu</h1>
        <p className="fm-breadcrumb-text">Manage all food items in a list view.</p>
      </div>

      <div className="fm-toolbar">
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="fm-filter-select">
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "all" ? "All categories" : CATEGORY_NAME_MAP[category] || category}
            </option>
          ))}
        </select>
        <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search food..." className="fm-search-input" />
      </div>

      <table className="fm-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredFoods.length > 0 ? (
            filteredFoods.map((item) => (
              <tr key={item._id}>
                <td><img src={buildImageUrl(item.images?.[0])} alt={item.itemName} className="fm-table-img" /></td>
                <td>{item.itemName}</td>
                <td>Rs. {item.price}</td>
                <td>{CATEGORY_NAME_MAP[item.category] || item.category}</td>
                <td>{item.isAvailable ? "Available" : "Unavailable"}</td>
                <td>
                  <div className="fm-table-actions">
                    <Link to={`/food-menu/edit/${item._id}`} className="fm-link-btn">Edit</Link>
                    <button className="reject-btn" onClick={() => handleDeleteFood(item._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="6" className="fm-empty-state">No foods found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FoodMenu;