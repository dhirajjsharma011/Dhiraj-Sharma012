import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "../Admincss/DashBoard.css"

const API_BASE_URL = "http://localhost:5533";

export default function DashBoard() {
  const [foods, setFoods] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [foodRes, userRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/api/show-food`),
          axios.get(`${API_BASE_URL}/api/show-all-users`),
        ]);

        setFoods(foodRes.data?.data || []);
        setUsers(userRes.data?.users || []); // ✅ fixed based on backend
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const cards = useMemo(() => {
    const availableFoods = foods.filter((item) => item.isAvailable).length;

    const foodCategories = new Set(
      foods.map((item) => item.category).filter(Boolean)
    ).size;

    const averagePrice = foods.length
      ? Math.round(
          foods.reduce((sum, item) => sum + Number(item.price || 0), 0) /
            foods.length
        )
      : 0;

    return [
      {
        title: "Total Foods",
        value: foods.length,
        note: "Items in your menu",
      },
      {
        title: "Available Now",
        value: availableFoods,
        note: "Ready to order",
      },
      {
        title: "Categories",
        value: foodCategories,
        note: "Active cuisine groups",
      },
      {
        title: "Registered Users",
        value: users.length,
        note: "All customer accounts",
      },
      {
        title: "Average Price",
        value: `₹ ${averagePrice}`, // ✅ fixed
        note: "Across all foods",
      },
      {
        title: "Latest Item",
        value: foods[0]?.itemName || "None",
        note: "Most recently added food",
      },
    ];
  }, [foods, users]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <p className="admin-kicker">Overview</p>
          <h1>Food ordering dashboard</h1>
        </div>

        <p className="admin-page-copy">
          A cleaner admin home with live counts from your foods and users.
        </p>
      </div>

      <div className="dashboard">
        {cards.map((card) => (
          <div className="card" key={card.title}>
            <h3>{card.title}</h3>
            <h1>{card.value}</h1>
            <p>{card.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}