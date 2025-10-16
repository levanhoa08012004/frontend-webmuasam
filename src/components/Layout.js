import { Routes, Route } from "react-router-dom";
import App from "../App";
import HomePage from "./User/Home/HomePage";
import Admin from "./Admin/Admin";
import ManageUser from "./Admin/Content/User/ManageUser";
import Dashboard from "./Admin/Content/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import NotFound from "./NotFound/NotFound";
import ManageProduct from "./Admin/Content/Product/ManageProduct";
import CreateProduct from "./Admin/Content/Product/CreateProduct";
import UpdateProduct from "./Admin/Content/Product/UpdateProduct";
import ManageCategory from "./Admin/Content/Category/ManageCategory";
import ManagePermission from "./Admin/Content/Permission/ManagePermission";
import ManageOrder from "./Admin/Content/Order/ManageOrder";
import ViewOrder from "./Admin/Content/Order/ViewOrder";
import ManageRole from "./Admin/Content/Role/ManageRole";
import BestSellerPage from "./User/BestSellerPage/BestSellerPage";
import ProductPage from "./User/ProductPage/ProductPage";
import ProductDetail from "./User/ProductDetail/ProductDetail";
import CartPage from "./User/CartPage/CartPage";
import CheckOut from "./User/CheckOut/CheckOut";
import ManageVoucher from "./Admin/Content/Voucher/ManageVoucher";
import UserInfo from "./User/UserInfor/UserInfo";
import ForgotPassword from "./Auth/ForgotPassword";
import ScrollToTopOnRouteChange from "../ScrollToTopOnRouteChange";

function Layout() {
  return (
    <>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="bestseller-page" element={<BestSellerPage />} />
          <Route path="sell-product" element={<ProductPage />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="sell-product/:keyword" element={<ProductPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckOut />} />
          <Route path="user-info" element={<UserInfo />} />
          <Route path="view-order/:id" element={<ViewOrder />} />

          {/* Add more routes here as needed */}
        </Route>
        <Route path="/admins" element={<Admin />}>
          <Route index element={<Dashboard />} />
          <Route path="manage-users" element={<ManageUser />} />
          <Route path="manage-products" element={<ManageProduct />} />
          <Route path="create-products" element={<CreateProduct />} />
          <Route path="update-product/:id" element={<UpdateProduct />} />
          <Route path="manage-categories" element={<ManageCategory />} />
          <Route path="manage-permissions" element={<ManagePermission />} />
          <Route path="manage-orders" element={<ManageOrder />} />
          <Route path="view-order/:id" element={<ViewOrder />} />
          <Route path="manage-roles" element={<ManageRole />} />
          <Route path="manage-vouchers" element={<ManageVoucher />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
            <ScrollToTopOnRouteChange/>

    </>
  );
}

export default Layout;
