import Home from "../pages/Home";
import Cart from "../pages/Cart";
import Category from "../pages/Category";
import NotFound from "../pages/NotFound";
import ProductDetail from "../pages/ProductDetail";
import Search from "../pages/Search";
import Success from "../pages/Success";
import Register from "../pages/Register";
import Login from "../pages/Login";
import { withAuth } from "../hocs";
import AccessDenied from "../AccessDenied";
import Profile from "../pages/Profile";
import OrderList from "../pages/Order/OrderList";
import OrderDetail from "../pages/Order/OrderDetail";
export default [
  {
    path: "/",
    element: Home,
  },
  {
    path: "/cart",
    element: Cart,
  },
  {
    path: "/category/:id",
    element: Category,
  },
  {
    path: "/product-detail/:id",
    element: ProductDetail,
  },
  {
    path: "/search",
    element: Search,
  },
  {
    path: "/success",
    element: Success,
  },
  {
    path: "/rigister",
    element: withAuth(Register),
  },
  {
    path: "/login",
    element: withAuth(Login),
  },
  {
    path: "/Me",
    element: Profile,
  },
  {
    path: "/order-list",
    element: OrderList,
  },
  {
    path: "/order-detail/:id",
    element: OrderDetail,
  },
  {
    path: "/access-denied",
    element: AccessDenied,
  },
  {
    path: "*",
    element: NotFound,
  },
];
