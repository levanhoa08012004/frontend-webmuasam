import { Col, Row } from "react-bootstrap";
import "./Header.scss";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import avatar from "../../assets/avatar-default.jpg";
import { BsHandbag } from "react-icons/bs";
import { getAllCategories, logout } from "../../services/apiServices";
import _ from "lodash";
import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css"; // cho Tippy cơ bản
import "tippy.js/animations/scale.css"; // nếu dùng animation scale
import { toast } from "react-toastify";
import { doLogOut } from "../../redux/action/userAction";
import logo from "../../assets/logo-shop-quần-áo-8.png";

function Header() {
  const [showMega, setShowMega] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart.cart);
  const totalQuantity = cart.totalQuantity;
  const account = useSelector((state) => state.user.account);
  const isAuthenticate = useSelector((state) => state.user.isAuthentication);
  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/sell-product?keyword=${encodeURIComponent(keyword)}`);
      setKeyword(""); // reset state

      // xóa query param khỏi URL sau 100ms
    } else {
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);
  const getAllCategory = async () => {
    let res = await getAllCategories();
    if (res && res.statusCode === 200) {
      const grouped = _.chain(res.data.result)
        .groupBy((item) => {
          const words = item.name.trim().split(" ");
          const firstWord = words[0];
          const lastWord = words[words.length - 1];
          return `${firstWord} ${lastWord}`;
        })
        .map((value, key) => ({ module: key, items: value }))
        .value();
      setCategories(grouped);
      console.log("category:", grouped);
    }
  };

  const handleCategoryClick = (id) => {
    navigate("/sell-product", { state: { categoryId: id } });
  };

  const handleLogOut = async () => {
    try {
      await logout();
      dispatch(doLogOut());
      navigate("/login");
    } catch (error) {
      console.log("Logout error:", error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Có lỗi xảy ra khi logout");
      }
    }
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary header">
      <Container fluid>
        <Navbar.Brand href="#" className="header-name" onClick={()=> navigate("/")}>
          <img
            src={logo}
            alt="Giới thiệu về chúng tôi"
            style={{ with: "80px", height: "80px" }}
          />
          
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll" className="header-nav">
          {/* Nav trái */}
          <div className="nav-left">
            <Nav className="me-auto my-2 my-lg-0" navbarScroll>
              <NavLink to="/" className="nav-link">
                Trang chủ
              </NavLink>

              <NavDropdown
                title="Sản Phẩm"
                id="basic-nav-dropdown"
                className="mega-dropdown"
                show={showMega}
                onMouseEnter={() => setShowMega(true)}
                onMouseLeave={() => setShowMega(false)}
              >
                <Container className="mega-menu p-4">
                  <Row>
                    {categories && categories.length > 0
                      ? categories.map((item, index) => (
                          <Col key={index}>
                            <h6>{item.module}</h6>
                            {item.items && item.items.length > 0
                              ? item.items.map((i, index) => (
                                  <span
                                    key={index}
                                    className="dropdown-item"
                                    onClick={() => handleCategoryClick(i.id)}
                                  >
                                    {i.name}
                                  </span>
                                ))
                              : ""}
                          </Col>
                        ))
                      : ""}
                  </Row>
                </Container>
              </NavDropdown>
              <NavLink
                to="/sell-product"
                state={{ sort: "createdAt,desc" }}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Hàng mới về
              </NavLink>
            </Nav>
          </div>

          {/* Search form ở giữa */}
          <div className="nav-center">
            <Form className="d-flex" onSubmit={handleSearch}>
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2 header-search"
                aria-label="Search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
              <Button variant="outline-success" type="submit">
                Search
              </Button>
            </Form>
          </div>

          {/* Dropdown bên phải */}
          {!isAuthenticate ? (
            <div className="nav-right">
              <Nav>
                <NavLink to="/login" className="nav-link">
                  Đăng Nhập
                </NavLink>
                <NavLink to="/register" className="nav-link">
                  Đăng ký
                </NavLink>
              </Nav>
            </div>
          ) : (
            <div className="nav-right">
              <Nav>
                {/* Giỏ hàng */}
                <NavLink to="/cart" className="nav-link">
                  <div className="cart-icon">
                    <BsHandbag className="icon" />
                    <span>{totalQuantity || 0}</span>
                  </div>
                </NavLink>

                {/* Avatar + Tippy menu */}
                <Tippy
                  interactive
                  placement="bottom-end"
                  delay={[0, 100]}
                  animation="scale"
                  arrow={true}
                  content={
                    <div className="account-menu">
                      <div
                        className="account-item"
                        onClick={() => navigate("/user-info")}
                      >
                        Thông tin cá nhân
                      </div>
                      <div className="account-item" onClick={handleLogOut}>
                        Đăng xuất
                      </div>
                    </div>
                  }
                >
                  <div className="nav-link account-trigger">
                    <img
                      src={
                        account?.image
                          ? `data:image/jpeg;base64,${account.image}`
                          : avatar
                      }
                      alt="avatar"
                      className="avatar"
                    />
                    <span>{account?.username}</span>
                  </div>
                </Tippy>
              </Nav>
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
