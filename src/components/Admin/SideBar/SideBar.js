import {
  ProSidebar,
  Menu,
  MenuItem,
  SubMenu,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
} from "react-pro-sidebar";
import "react-pro-sidebar/dist/css/styles.css";
import { FaTachometerAlt, FaGem, FaReact } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import sidebarBg from "../../../assets/bg2.jpg";
import "./SideBar.scss";
import { logout } from "../../../services/apiServices";
import { useDispatch, useSelector } from "react-redux";
import { doLogOut } from "../../../redux/action/userAction";
import { toast } from "react-toastify";
import { MdLogout } from "react-icons/md";

const SideBar = ({ image, collapsed, toggled, handleToggleSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const account = useSelector((state) => state.user.account);
  const isAuthenticate = useSelector((state) => state.user.isAuthentication);

  const handleLogOut = async () => {
    try {
      await logout();
      dispatch(doLogOut());
      navigate("/login");
      toast.success("Đăng xuất thành công");
    } catch (error) {
      console.log("Logout error:", error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
        navigate("/login");
      } else {
        toast.error("Có lỗi xảy ra khi logout");
      }
    }
  };
  return (
    <>
      <ProSidebar
        image={sidebarBg}
        collapsed={collapsed}
        toggled={toggled}
        breakPoint="md"
        onToggle={handleToggleSidebar}
      >
        <SidebarHeader>
          <div
            style={{
              padding: "24px",
              textTransform: "uppercase",
              fontWeight: "bold",
              fontSize: 14,
              letterSpacing: "1px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            <FaReact size={"3em"} color="00bfff" />
            <span>Hoa Van</span>
          </div>
        </SidebarHeader>
        {isAuthenticate === true && account.role.name === "SUPER_ADMIN" && (
          <SidebarContent>
            <Menu iconShape="circle">
              <MenuItem
                icon={<FaTachometerAlt />}
                //   suffix={
                //     <span className="badge red">
                //       new
                //     </span>
                //   }
              >
                dashboard
                <Link to="/admins" />
              </MenuItem>
            </Menu>
            <Menu iconShape="circle">
              <SubMenu icon={<FaGem />} title="Quản lý">
                <MenuItem>
                  Quản lý người dùng
                  <Link to="/admins/manage-users" />
                </MenuItem>
                <MenuItem>
                  Quản lý Sản phẩm
                  <Link to="/admins/manage-products" />
                </MenuItem>
                <MenuItem>
                  Quản lý Thể loại
                  <Link to="/admins/manage-categories" />
                </MenuItem>
                <MenuItem>
                  Quản lý Đơn hàng
                  <Link to="/admins/manage-orders" />
                </MenuItem>
                <MenuItem>
                  Quản lý Voucher
                  <Link to="/admins/manage-vouchers" />
                </MenuItem>
                <MenuItem>
                  Quản lý Role
                  <Link to="/admins/manage-roles" />
                </MenuItem>
                <MenuItem>
                  Quản lý Permission
                  <Link to="/admins/manage-permissions" />
                </MenuItem>
              </SubMenu>
            </Menu>
          </SidebarContent>
        )}
        {isAuthenticate === true && account.role.name === "SHIPPER" && (
          <SidebarContent>
            
            <Menu iconShape="circle">
              <SubMenu icon={<FaGem />} title="Quản lý">
                
                <MenuItem>
                  Quản lý Đơn hàng
                  <Link to="/admins/manage-orders" />
                </MenuItem>
                
              </SubMenu>
            </Menu>
          </SidebarContent>
        )}

        <SidebarFooter style={{ textAlign: "center" }}>
          <div
            className="sidebar-btn-wrapper"
            style={{
              padding: "20px 24px",
            }}
          >
            <MdLogout />
            <span
              style={{
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                overflow: "hidden",
                cursor: "pointer",
              }}
              onClick={handleLogOut}
            >
              Đăng xuất
            </span>
          </div>
        </SidebarFooter>
      </ProSidebar>
    </>
  );
};

export default SideBar;
