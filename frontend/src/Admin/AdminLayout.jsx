import React from "react";
import { Outlet } from "react-router-dom";
import AdminDash from "../Admin/AdminDash"
import "../Admincss/AdminLayout.css"

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <AdminDash />
      <main className="admin-content-shell">
        <Outlet />
      </main>
    </div>
  );
}