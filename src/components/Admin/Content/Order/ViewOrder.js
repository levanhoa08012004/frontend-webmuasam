import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderById } from "../../../../services/apiServices";
import "./ViewOrder.scss";
import { BsCashCoin, BsCoin } from "react-icons/bs";
import { FaRegCalendarTimes, FaPhoneAlt } from "react-icons/fa";
import { IoHomeOutline } from "react-icons/io5";
import { MdEmail, MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import OrderStatusSteps from "./OrderStatusSteps ";
import { useSelector } from "react-redux";
import ReviewProduct from "../../../User/UserInfor/ReviewProduct";

function ViewOrder() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [order, setOrder] = useState({});
  const account = useSelector((state) => state.user.account);
    const [showReview, setShowReview] = useState(false);
    const [productId,setProductId] = useState("");
  
  useEffect(() => {
    if (id) {
      fetchOrderDetails(id);
    } else {
      return;
    }
  }, [id]);

  const fetchOrderDetails = async (id) => {
    let res = await getOrderById(id);
    if (res && res.data) {
      setOrder(res.data);
      console.log("Order details fetched successfully:", res.data);
    } else {
      console.error("Failed to fetch order details");
    }
  };
  const date = new Date(order.createdAt);

  const handleRouter = ()=>{
    if(account?.role?.name ==="USER"){
      navigate("/user-info");
    }else{
      navigate("/admins/manage-orders")
    }
  }
  const handleReview = (productId)=>{
    setShowReview(true);
    setProductId(productId);
  }
  return (
    <>
      <div
        className="container-fluid py-4"
        style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
      >
        {order ? (
          <div className="order-details-container">
            <div>
              <div className="order-header" style={{ margin: "50px" }}>
                <h2>Trạng thái đơn hàng</h2>
              </div>
              <OrderStatusSteps currentStatus={order.status} paymentMethod={order.paymentMethod} />
            </div>
            <div className="order-header">
              <h2>Thông tin đơn hàng {order.id}</h2>
            </div>
            <div className="order-info">
              <div className="order-info-user">
                <ul className="order-info-details">
                  <li>
                    <p>
                      <MdOutlineDriveFileRenameOutline />
                      <b>Tên khách hàng:</b> {order.fullName}
                    </p>
                  </li>
                  <li>
                    <p>
                      <FaPhoneAlt />
                      <b>Số điện thoại:</b> {order.phoneNumber}
                    </p>
                  </li>
                  <li>
                    <p>
                      <MdEmail />
                      <b>Email:</b> {order.email}
                    </p>
                  </li>
                  <li>
                    <p>
                      <IoHomeOutline />
                      <b>Địa chỉ:</b> {order.address}
                    </p>
                  </li>
                </ul>
              </div>
              <div className="order-info-user">
                <ul className="order-info-details">
                  <li>
                    <p>
                      <BsCoin />
                      <b>Tổng tiền:</b> {order.total_price} VNĐ
                    </p>
                  </li>
                  <li>
                    <p>
                      <BsCashCoin />
                      <b>Phương thức thanh toán:</b> {order.paymentMethod}
                    </p>
                  </li>
                  <li>
                    <p>
                      <FaRegCalendarTimes />
                      <b>Ngày đặt:</b> {date.toLocaleString()}
                    </p>
                  </li>
                </ul>
                <button
                  className="btn-back"
                  onClick={handleRouter}
                >
                  {"<<<"} Back to manager order
                </button>
              </div>
            </div>
            <div className="order-header">
              <h2>Chi tiết sản phẩm</h2>
            </div>
            {order.orderDetails?.map((detail) => (
              <div
                className="order-item"
                key={detail.id}
                style={{ borderBottom: "1px solid #ccc", padding: "10px 0" }}
              >
                <div className="order-item-cart">
                  <div className="order-item-info">
                    <div className="order-item-image">
                      <img
                        src={`data:image/jpeg;base64,${detail.productVariant.image}`}
                        alt={detail.productVariant.productName}
                        width="80"
                      />
                    </div>
                    <div className="order-item-details">
                      <div className="order-item-name">
                        <p>
                          <b>Sản phẩm:</b> {detail.productVariant.name}
                        </p>
                      </div>
                      <div className="order-item-variant">
                        <p>
                          {detail.productVariant.color},{" "}
                          {detail.productVariant.size}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="order-item-quantity">
                    <p>
                      <b>{detail.quantity}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b> X{" "}
                      <b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {detail.price} VNĐ</b>
                    </p>
                  </div>
                  {
                    account?.role?.name ==="USER" && order.status==="COMPLETED" ?(<div className="review-button">
                      <button style={{border: "none",
                            background: "#D0011B",
                            color: "#ffffffff",
                            borderRadius: "3px",
                            padding: "5px 10px"}}  onClick={()=> handleReview(detail.productId)}>Đánh giá</button>
                    </div>):("")
                  }

                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Đang tải dữ liệu...</p>
        )}
              <ReviewProduct show={showReview} setShow={setShowReview} productId={productId}/>
        
      </div>
    </>
  );
}

export default ViewOrder;
