import {createBrowserRouter, RouterProvider } from "react-router"
import PrincipalLayout from "./Layouts/PrincipalLayout";
import HomePage from "./Pages/HomePage";
import AboutUs from "./Pages/AboutUs";
import Services from "./Pages/Services";
import Blog from "./Pages/Blog";
import Contact from "./Pages/Contact";

function Router() {
  const router = createBrowserRouter([
    {
      path: "/", Component: PrincipalLayout,
      children: [
        {index: true, Component: HomePage},
        {path: "Services", Component:Services},
        {path: "Blog", Component:Blog},
        {path: "about", Component:AboutUs},
        {path: "Contact", Component:Contact}
      ]
    },
  ]);

  return (<RouterProvider router={router}></RouterProvider>)

}

export default Router