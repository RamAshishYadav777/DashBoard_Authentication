import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet, useNavigate } from "react-router-dom";

const Wrapper = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen((s) => !s);

  const handleLogout = () => {
    localStorage.removeItem("loginData");
    navigate("/"); // back to login
  };

  const stored = localStorage.getItem("loginData");
  const user = stored ? JSON.parse(stored).user : { name: "Guest", email: "" };

  return (
    <div>
      <Navbar
        toggleSidebar={toggleSidebar}
        user={user}
        onLogout={handleLogout}
      />
      <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />
      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Wrapper;
