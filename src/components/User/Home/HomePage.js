import BestSelling from "../BestSelling";
import DarkVariantExample from "./Carousel";
import "./HomePage.scss";
import NewProducts from "../NewProducts";
import { NavLink } from "react-router-dom";
import introduction from "../../../assets/logo-shop-quan-ao-nam-9.jpg";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getCart } from "../../../services/apiServices";
import VoucherHome from "./VoucherHome/VoucherHome";

function HomePage() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cartResponse = await getCart();
        if (cartResponse && cartResponse.statusCode === 200) {
          dispatch({ type: "FETCH_CART_SUCCESS", payload: cartResponse.data });
        }
      } catch (err) {
        console.error("Load cart error:", err);
      }
    };

    fetchCart();
  }, [dispatch]);
  return (
    <div className="home-page">
      <div className="home-content">
        <div>
          <DarkVariantExample />
        </div>
        <div className="voucher-home">
        <VoucherHome/>
        </div>
        <div className="best-selling-container">
          <BestSelling limit={10} usePagination={false} />
          <div className="nav">
            <NavLink
              to="/bestseller-page"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              XEM THÊM SẢN PHẨM
            </NavLink>
          </div>
        </div>
        <div className="best-selling-container">
          <NewProducts
            limit={10}
            usePagination={false}
            sort={"createdAt,desc"}
          />
          <div className="nav">
            <NavLink
              to="/sell-product"
              state={{ sort: "createdAt,desc" }}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              XEM THÊM SẢN PHẨM
            </NavLink>
          </div>
        </div>
        <div className="section-introduction">
          <div className="introduction">
            <div className="introduction-img">
              <img src={introduction} alt="Giới thiệu về chúng tôi" />
            </div>
            <div className="introduction-content">
              <h3>VỀ CHÚNG TÔI</h3>
              <p>
                Chào mừng bạn đến với cửa hàng trực tuyến của chúng tôi! Chúng
                tôi tự hào mang đến cho bạn một trải nghiệm mua sắm tuyệt vời
                với đa dạng sản phẩm chất lượng cao và dịch vụ khách hàng tận
                tâm.
              </p>
              <p>
                Tại cửa hàng của chúng tôi, bạn sẽ tìm thấy mọi thứ từ thời
                trang, đồ gia dụng, công nghệ, đến các sản phẩm làm đẹp và chăm
                sóc sức khỏe. Chúng tôi hợp tác với các thương hiệu uy tín để
                đảm bảo rằng mỗi sản phẩm đều đáp ứng tiêu chuẩn cao về chất
                lượng và độ bền.
              </p>
              <p>
                Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ bạn trong quá trình
                mua sắm, từ việc chọn lựa sản phẩm phù hợp đến giải đáp mọi thắc
                mắc của bạn.
              </p>
              <p>
                Cảm ơn bạn đã tin tưởng và lựa chọn cửa hàng của chúng tôi.
                Chúng tôi cam kết mang đến cho bạn trải nghiệm mua sắm trực
                tuyến tốt nhất!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
