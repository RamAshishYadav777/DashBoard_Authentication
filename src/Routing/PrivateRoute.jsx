import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const loginData = localStorage.getItem("loginData");
  const isAuth = loginData ? JSON.parse(loginData).loggedIn : false;

  return isAuth ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRoute;
