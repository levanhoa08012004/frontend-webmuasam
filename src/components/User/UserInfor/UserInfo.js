import React, { useEffect, useState } from "react";
import { Row, Col, Table, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { doLogin, doLogOut } from "../../../redux/action/userAction";
import {
  changeStatus,
  getAccount,
  getAllOrdersByUser,
} from "../../../services/apiServices";
import ModalUpdateAccount from "./ModalUpdateAccount";
import ModalChangePassword from "./ModalChangePassword";
import avatar from "../../../assets/avatar-default.jpg";
import "./UserInfo.scss";

function UserInfo() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [account, setAccount] = useState("");
  const [orders, setOrders] = useState([]);
  const [show, setShow] = useState(false);

  const [showModalChangePw, setShowModalChangePW] = useState(false);

  // Giả lập fetch đơn hàng
  useEffect(() => {
    fetchOrders();
    fetchAccount();
  }, []);
  const fetchOrders = async () => {
    const res = await getAllOrdersByUser();
    setOrders(res.data.result);
    console.log(res);
  };
  const handleLogout = () => {
    dispatch(doLogOut());
    toast.success("Đăng xuất thành công!");
    navigate("/login");
  };
  const fetchAccount = async () => {
    try {
      let res = await getAccount();
      setAccount(res.data);
    } catch (error) {
      navigate("/login");

      if (error.response) {
        toast.error(
          error.response.data.message ||
            error.response.data ||
            "Get Account failed"
        );
      } else {
        toast.error(error.message || "Something went wrong");
      }
      console.error("Get Account error:", error);
    }
  };

  const handleClickBtnUpdate = () => {
    setShow(true);
  };
  const handleShowChangePassword = () => {
    setShowModalChangePW(true);
  };

  const handleChangeStatus = async (orderId, status) => {
    try {
      if (status === "DELIVERED") {
        await changeStatus(orderId, "COMPLETED");
        toast.success("Xác nhận đơn hàng thành công");
        await fetchOrders();
      }
    } catch (error) {
      if (error.response) {
        toast.error(
          error.response.data.message ||
            error.response.data ||
            "Change status failed"
        );
      } else {
        toast.error(error.message || "Something went wrong");
      }
    }
  };

  return (
    <div className="account-page container mt-4">
      <Row>
        {/* Cột trái */}
        <Col md={3} className="border-end">
          <h5>TRANG TÀI KHOẢN</h5>
          <p>
            <strong>Xin chào, {account.name || "Người dùng"}!</strong>
          </p>
          <p>Thông tin tài khoản</p>
          <p>
            <img
              src={
                account?.image
                  ? `data:image/jpeg;base64,${account.image}`
                  : avatar
              }
              alt="avatar"
              width={200}
              height={200}
              style={{ borderRadius: "50%" }}
            />
          </p>
          <p>Giới tính: {account.gender} </p>
          <p>
            {" "}
            Tên tài khoản: <strong>{account.name}</strong>
          </p>
          <Button variant="link" onClick={handleClickBtnUpdate}>
            Sửa thông tin
          </Button>
          <Button variant="link" onClick={handleShowChangePassword}>
            Đổi mật khẩu
          </Button>
          <Button variant="link" onClick={handleLogout}>
            Đăng xuất
          </Button>
        </Col>

        {/* Cột phải */}
        <Col md={9}>
          <h5>TÀI KHOẢN</h5>
          <p>
            <span role="img" aria-label="home">
              🏠
            </span>{" "}
            Địa chỉ: {account.address || "Chưa có địa chỉ"}
          </p>
          <p>
            <span role="img" aria-label="phone"></span>📧 Email:{" "}
            {account.email || "Chưa có số điện thoại"}
          </p>

          <h5 className="mt-4">ĐƠN HÀNG CỦA BẠN</h5>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Mã đơn hàng</th>
                <th>Thành tiền</th>
                <th>Trạng thái</th>
                <th>Payment</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.total_price}</td>
                    <td>{order.status}</td>
                    <td>{order.paymentMethod}</td>
                    <td>
                      {order && order.status && order.status === "DELIVERED" ? (
                        <button
                          className=""
                          style={{
                            padding: "4px 5px",
                            border: "1px solid green",
                            background: "rgba(247, 176, 10, 0.5)",
                            color: "green",
                            borderRadius: "3px",
                            cursor: "pointer",
                          }}
                          onClick={() =>
                            handleChangeStatus(order.id, order.status)
                          }
                        >
                          Xác nhận đơn hàng
                        </button>
                      ) : (
                        <span
                          style={{
                            background: "rgba(13, 213, 13, 0.5)",
                            color: "white",
                            borderRadius: "5px",
                            padding: "4px 10px",
                          }}
                        >
                          {order.status}
                        </span>
                      )}{" "}
                    </td>
                    <td>
                      <button
                        style={{
                          border: "none",
                          background: "#D0011B",
                          color: "#ffffffff",
                          borderRadius: "3px",
                          padding: "5px 10px",
                        }}
                        onClick={() => navigate(`/view-order/${order.id}`)}
                      >
                        Xem đơn hàng
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center">
                    Không có đơn hàng nào.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Col>
      </Row>
      <ModalUpdateAccount
        show={show}
        setShow={setShow}
        dataUpdate={account}
        fetchAccount={fetchAccount}
      />
      <ModalChangePassword
        show={showModalChangePw}
        setShow={setShowModalChangePW}
      />
    </div>
  );
}
export default UserInfo;
