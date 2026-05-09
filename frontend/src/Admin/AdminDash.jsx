import React from "react";
import { NavLink } from "react-router-dom";
import "../Admincss/AdminDash.css"

const navItems = [
  { to: "/admin", label: "Dashboard" },
  { to: "/create-food", label: "Create Food" },
  { to: "/food-category", label: "Categories" },
  { to: "/food-menu", label: "Food List" },
   { to: "/orderss", label: "Orders"},
  { to: "/reg-users", label: "Users" },
 
];  

export default function AdminDash() {
  return (
    <aside className="admin-sidebar-shell">
      <div className="profile">
        <div className="avatar">A</div>
        <p>Admin Panel</p>
        <span>Manage foods, categories and users</span>
      </div>

      <nav>
        <ul>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  isActive ? "admin-nav-link active" : "admin-nav-link"
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}