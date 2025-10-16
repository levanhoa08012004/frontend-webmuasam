import { NavLink, useNavigate } from "react-router-dom";
import momo from "../../../assets/momo.jpg";
import cod from "../../../assets/cod.png";
import "./CheckOut.scss";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { IoMdPricetag } from "react-icons/io";
import { IoCloseCircle } from "react-icons/io5";

import {
  checkVoucher,
  getAllVoucher,
  getCart,
  paymentByCash,
  paymentByMomo,
} from "../../../services/apiServices";
import { toast } from "react-toastify";
import { updateTotalPriceCart } from "../../../redux/action/cartAction";
import ViewListVoucher from "./ViewListVoucher";
function CheckOut() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [voucherCode, setVoucherCode] = useState("");
  const [voucherInput, setVoucherInput] = useState("");
  const [voucher, setVoucher] = useState("");
  const [totalPriceCart, setTotalPriceCart] = useState(0);
  const [listVoucher, setListVoucher] = useState([]);
  const [showAllVoucher, setShowAllVoucher] = useState(false);
  const cart = useSelector((state) => state.cart.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handlePaymentChange = (e) => {
    setPaymentMethod(e.target.value);
  };
  useEffect(() => {
    fetchAllVoucher();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAllVoucher = async () => {
    try {
      let res = await getAllVoucher(1, 5);
      let cartDB = await getCart();
      setTotalPriceCart(cartDB.data.totalPrice);
      setListVoucher(res.data.result);
      dispatch(updateTotalPriceCart(cartDB.data.totalPrice));
    } catch (error) {
      console.log(error);
    }
  };
  const handleDeleteVoucher = async () => {
    setVoucherCode("");
    setVoucher("");
    dispatch(updateTotalPriceCart(totalPriceCart));
  };

  const handleCheckVoucher = async () => {
    if (!voucherInput) {
      toast.error("Vui lòng chọn mã");
      return;
    }
    try {
      let res = await checkVoucher(voucherInput, cart.totalPrice);
      console.log(res);
      if (res && res.statusCode === 200) {
        if (res.data.discountPercent > 0 && res.data.discountAmount === 0) {
          let totalPriceUpdate =
            totalPriceCart - (totalPriceCart / 100) * res.data.discountPercent;
          setVoucher(res.data);
          setVoucherCode(voucherInput);

          dispatch(updateTotalPriceCart(totalPriceUpdate));
        } else if (
          res.data.discountAmount > 0 &&
          res.data.discountPercent === 0
        ) {
          let totalPriceUpdate = totalPriceCart - res.data.discountAmount;
          setVoucher(res.data);

          dispatch(updateTotalPriceCart(totalPriceUpdate));
        } else {
          toast.error("Voucher không hợp lệ");
        }
      } else {
        setVoucherCode("");
        setVoucher(null);
        toast.error(res.message);
        return;
      }
    } catch (error) {
      setVoucherCode("");
      setVoucher(null);
      console.log("checkVoucher error:", error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Có lỗi xảy ra khi kiểm tra voucher");
      }
    }
  };

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(111);
    try {
      const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      toast.error("Invalid email format");
      return;
    }
      if (paymentMethod === "cod") {
        let data = await paymentByCash(
          fullname,
          phone,
          email,
          address,
          voucherCode
        );
        if (data && data.statusCode === 200) {
          navigate("/");
          toast.success("Đặt hàng thành công");
        } else {
          toast.error(cart.error);
        }
      } else if (paymentMethod === "bank") {
        let data = await paymentByMomo(
          fullname,
          phone,
          email,
          address,
          voucherCode
        );
        window.location.href = data.data.payUrl;
        console.log(data);
      }
    } catch (err) {
      console.log("payment: ", err);
    }
  };

  const handleApplyVoucher = (code) => {
    setVoucherCode(code);
    setShowAllVoucher(false);
  };
  return (
    <div className="checkout-container">
      <div className="checkout-info">
        <span>Thông tin giao hàng</span>
        <form className="form-info" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Họ và tên"
            onChange={(event) => setFullname(event.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Email"
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Số điện thoại"
            onChange={(event) => setPhone(event.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Địa chỉ"
            onChange={(event) => setAddress(event.target.value)}
            required
          />
          <h3>Phương thức thanh toán</h3>
          <div class="payment-methods">
            <label class="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={handlePaymentChange}
              />
              <div class="option-content">
                <img src={cod} alt="COD" />
                <span>Thanh toán khi giao hàng (COD)</span>
              </div>
            </label>

            <label class="payment-option">
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === "bank"}
                onChange={handlePaymentChange}
              />
              <div class="option-content">
                <img src={momo} alt="MOMO" />
                <span>Chuyển khoản qua Momo</span>
              </div>
            </label>
          </div>
          <div className="checkout-button">
            <NavLink to="/cart" className="nav-link">
              Giỏ Hàng
            </NavLink>

            <input type="submit" value="Thanh toán" />
          </div>
        </form>
      </div>

      <div className="checkout-cart">
        <div className="cart-list-item">
          {cart && cart.items && cart.items.length > 0 ? (
            cart.items.map((item, index) => (
              <div className="cart-item" key={index}>
                <div className="cart-item-info">
                  <div className="cart-item-image">
                    <img
                      src={`data:image/jpeg;base64,${item.image}`}
                      alt={item.name}
                      key={item.id}
                    />
                    <span>{item.quantity}</span>
                  </div>
                  <div className="cart-item-details">
                    <div className="cart-item-name">
                      <p>
                        <b>Sản phẩm:</b> {item.name}
                      </p>
                    </div>
                    <div className="cart-item-variant">
                      <p>
                        {item.productVariant.color}, {item.productVariant.size}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="cart-item-quantity">
                  <div className="cart-item-price">
                    {" "}
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                    {item.price ? item.price.toLocaleString("en-US") : 0}
                    <span>đ</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>Chưa có sản phẩm nào trong giỏ hàng</p>
          )}
        </div>
        <div className="voucher-container">
          <div className="voucher-check">
            <input
              type="text"
              placeholder="Mã giảm giá"
              value={voucherInput == null ? "" : voucherInput}
              onChange={(event) => setVoucherInput(event.target.value)}
            />
            <button onClick={handleCheckVoucher}>Sử dụng</button>
          </div>
          <div className="voucher-view">
            <button onClick={() => setShowAllVoucher(true)}>
              Xem thêm mã giảm giá
            </button>
          </div>
          <div className="voucher-list">
            {listVoucher && listVoucher.length > 0
              ? listVoucher.map((item, index) => (
                  <div
                    className="voucher-item"
                    key={`voucher-${index}`}
                    onClick={() => setVoucherInput(item.code)}
                  >
                    {item.description}
                  </div>
                ))
              : "Không có voucher nào"}
          </div>
        </div>
        <div className="price-order">
          <div className="price-temp">
            <span>Tạm tính</span>
            <div className="price">
              {" "}
              {totalPriceCart && totalPriceCart > 0
                ? totalPriceCart.toLocaleString("en-US")
                : 0}
              <span>đ</span>
            </div>
          </div>
          <div className="price-voucher">
            {voucher && <span>Mã giảm giá</span>}
            {voucher &&
              (voucher.discountAmount !== 0 ? (
                <div className="total-price">
                  <div>
                    <IoMdPricetag />
                    {voucher.code}
                    <IoCloseCircle onClick={handleDeleteVoucher} />
                  </div>
                  <div>
                    {voucher.discountAmount.toLocaleString("en-US")}
                    <span>đ</span>
                  </div>
                </div>
              ) : (
                <div className="total-price">
                  <div>
                    <IoMdPricetag />
                    {voucher.code}
                    <IoCloseCircle onClick={handleDeleteVoucher} />
                  </div>
                  <div>
                    {voucher.discountPercent}
                    <span>%</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
        <div className="total-price">
          <span>Tổng Cộng</span>
          <div className="price">
            {" "}
            {cart && cart.totalPrice
              ? cart.totalPrice.toLocaleString("en-US")
              : 0}
            <span>đ</span>
          </div>
        </div>
      </div>
      <ViewListVoucher
        show={showAllVoucher}
        setShow={setShowAllVoucher}
        handleApplyVoucher={handleApplyVoucher}
      />
    </div>
  );
}

export default CheckOut;
