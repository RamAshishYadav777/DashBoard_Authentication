import React from "react";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { Toaster } from "sonner";

import Wrapper from "../components/Wrapper";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import List from "../pages/List";
import Add from "../pages/Add";
import PrivateRoute from "./PrivateRoute"; 

// Root layout with Toaster
const RootLayout = () => {
  return (
    <>
      <Toaster position="top-right" />
      <Outlet />
    </>
  );
};

const Routing = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        element: <PrivateRoute />, // protecting these routes
        children: [
          {
            path: "/admin",
            element: <Wrapper />,
            children: [
              {
                path: "list",
                element: <List />,
              },
              {
                path: "add",
                element: <Add />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default Routing;
