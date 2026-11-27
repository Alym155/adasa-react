import { useState } from "react";
// import "./App.css";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Blog from "./pages/Blog/Blog";
import { RouterProvider ,createBrowserRouter  } from "react-router";
import Blog_details from "./pages/Blog-details/Blog_details";

function App() {
  const Router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/about",
      element: <About />,
    },
    {
      path: "/blog",
      element: <Blog />,
    },
    {
      path: "/blog/:slug",
      element: <Blog_details/>,
    }

  ]);

  return (
    <>
      <RouterProvider router={Router} />
    </>
  );
}

export default App;
