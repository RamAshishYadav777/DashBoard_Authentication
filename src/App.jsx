import React from "react";
import { RouterProvider } from "react-router-dom";
import Route from "./Routing/Route";
const App = () => {
  return <RouterProvider router={Route} />;
};

export default App;
