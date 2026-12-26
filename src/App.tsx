import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Outlet,
} from "@tanstack/react-router";
import Navbar from "./Component/navBar";
import Home from "./pages/home";
import BlogDetail from "./pages/blogDetail";
import CreateBlog from "./pages/createBlog";
import NotFound from "./pages/notFound";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: () => <NotFound />,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const detailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$id",
  component: BlogDetail,
});

const createRoutePage = createRoute({
  getParentRoute: () => rootRoute,
  path: "/create",
  component: CreateBlog,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  detailRoute,
  createRoutePage,
]);

const router = createRouter({ routeTree });

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <RouterProvider router={router} />
      </main>
    </>
  );
}
