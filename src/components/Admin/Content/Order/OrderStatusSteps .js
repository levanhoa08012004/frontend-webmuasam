import React from "react";
import { FaHourglass, FaFileAlt, FaMoneyBillWave, FaBox, FaTruck, FaBullseye, FaUserCheck, FaFlag, FaTimes } from "react-icons/fa";
import "./OrderStatusSteps.scss";

const OrderStatusSteps = ({ currentStatus, paymentMethod }) => {
  const STATUS_ORDER_ERROR = ["CANCELLED", "PAYMENT_FAILED", "FAILED_DELIVERY", "REFUNDED"];

  const STATUS_ORDER_VIETNAMESE = {
    PENDING: "Tạo đơn",
    PAYMENT_PENDING: "Chờ thanh toán",
    PLACED: "Đặt hàng thành công (COD)",
    PAID: "Đã thanh toán",
    CONFIRMED: "Shop xác nhận",
    PACKED: "Đóng gói",
    SHIPPING: "Đang giao",
    DELIVERED: "Shipper giao thành công",
    CUSTOMER_CONFIRMED: "Khách xác nhận đã nhận hàng",
    COMPLETED: "Hoàn tất",
    CANCELLED: "Hủy đơn",
    PAYMENT_FAILED: "Thanh toán thất bại",
    FAILED_DELIVERY: "Giao thất bại",
    REFUNDED: "Hoàn tiền",
  };

  const STATUS_ORDER_STEPS =
    paymentMethod === "COD"
      ? ["PENDING","PLACED","CONFIRMED","PACKED","SHIPPING","DELIVERED","CUSTOMER_CONFIRMED","COMPLETED"]
      : ["PENDING","PAYMENT_PENDING","PAID","CONFIRMED","PACKED","SHIPPING","DELIVERED","CUSTOMER_CONFIRMED","COMPLETED"];

  const STATUS_ICONS = {
    PENDING: <FaHourglass />,
    PAYMENT_PENDING: <FaHourglass />,
    PLACED: <FaFileAlt />,
    PAID: <FaMoneyBillWave />,
    CONFIRMED: <FaFileAlt />,
    PACKED: <FaBox />,
    SHIPPING: <FaTruck />,
    DELIVERED: <FaBullseye />,
    CUSTOMER_CONFIRMED: <FaUserCheck />,
    COMPLETED: <FaFlag />,
    CANCELLED: <FaTimes />,
    PAYMENT_FAILED: <FaTimes />,
    FAILED_DELIVERY: <FaTimes />,
    REFUNDED: <FaTimes />,
  };

  if (STATUS_ORDER_ERROR.includes(currentStatus)) {
    return <span className="badge-error">{STATUS_ORDER_VIETNAMESE[currentStatus]}</span>;
  }

  const currentIndex = STATUS_ORDER_STEPS.indexOf(currentStatus);

  return (
    <div className="order-steps">
      {STATUS_ORDER_STEPS.map((step, i) => (
        <div key={step} className={`step ${i < currentIndex ? "completed" : i === currentIndex ? "current" : ""}`}>
          <span className="step-circle"><span className="icon-status">{STATUS_ICONS[step]}</span></span>
          <span className="step-label">{STATUS_ORDER_VIETNAMESE[step]}</span>
        </div>
      ))}
    </div>
  );
};

export default OrderStatusSteps;
