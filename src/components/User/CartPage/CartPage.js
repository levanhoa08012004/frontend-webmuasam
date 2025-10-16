import { useSelector, useDispatch } from "react-redux";
import "./CartPage.scss";
import { MdClose } from "react-icons/md";

import {
  removeFromCart,
  updateQuantity,
} from "../../../redux/action/cartAction";
import { BsCoin } from "react-icons/bs";
import { FaRegCalendarTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const now = new Date();
  const formattedDate = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const cart = useSelector((state) => state.cart.cart);
  const handleIncrease = (cartItemId, quantity) => {
    dispatch(updateQuantity(cartItemId, quantity + 1));
  };
  const handleDecrease = (cartItemId, quantity) => {
    if (quantity === 1) {
      const confirmDelete = window.confirm(
        "Sản phẩm chỉ còn 1, bạn có muốn xóa khỏi giỏ hàng không?"
      );
      if (confirmDelete) {
        dispatch(removeFromCart(cartItemId));
      }
      return;
    }
    dispatch(updateQuantity(cartItemId, quantity - 1));
  };
  const handleRemove = (cartItemId) => {
    const confirmDelete = window.confirm(
      "bạn muốn xóa sản phẩm này khỏi giỏ hàng không?"
    );
    if (confirmDelete) {
      dispatch(removeFromCart(cartItemId));
    }
    return;
  };
  return (
    <div className="cart-container">
      <div className="cart-content">
        <div className="cart-list-item">
          {cart && cart.items && cart.items.length > 0 ? (
            cart.items.map((item, index) => (
              <div className="cart-item" key={index}>
                <div
                  className="cart-remove"
                  onClick={() => handleRemove(item.id)}
                >
                  <MdClose />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-image">
                    <img
                      src={`data:image/jpeg;base64,${item.image}`}
                      alt={item.name}
                      key={item.id}
                    />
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
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {item.price.toLocaleString("en-US")} <span>đ</span>
                  </div>
                  <div>
                    <div className="product-detail-variant">
                      <div className="quantity-control">
                        <button
                          type="button"
                          className="btn-qty"
                          onClick={() => handleDecrease(item.id, item.quantity)}
                        >
                          −
                        </button>
                        <input
                          type="number"
                          id="quantity-input"
                          value={item.quantity}
                        />
                        <button
                          type="button"
                          className="btn-qty"
                          onClick={() => handleIncrease(item.id, item.quantity)}
                        >
                          +
                        </button>
                      </div>
                    </div>{" "}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>Chưa có sản phẩm nào trong giỏ hàng</p>
          )}
        </div>
        <div className="cart-info">
          <div className="order-info-user">
            <ul className="order-info-details">
              <li>
                <p>
                  <BsCoin />
                  <b>Tổng tiền:</b> {cart.totalPrice ? cart.totalPrice.toLocaleString("en-US") : 0}<span>đ</span>
                </p>
              </li>
              <li>
                <p>
                  <FaRegCalendarTimes />
                  <b>Ngày đặt:</b> {formattedDate}
                </p>
              </li>
              <button className="btn-back" onClick={() => navigate("/checkout")}>
                Đặt hàng
              </button>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
