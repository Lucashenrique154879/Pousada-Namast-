import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Galeria from "../pages/galeria/page";
import SaoThome from "../pages/sao-thome/page";
import Blog from "../pages/blog/page";
import BlogPost from "../pages/blog/post/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/galeria",
    element: <Galeria />,
  },
  {
    path: "/sao-thome",
    element: <SaoThome />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;