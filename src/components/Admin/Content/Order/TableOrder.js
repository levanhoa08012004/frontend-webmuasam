import ReactPaginate from "react-paginate";
import { useNavigate } from "react-router-dom";
import { changeStatus, changeStatusAdmin } from "../../../../services/apiServices";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

function TableOrder(props) {
  const navigate = useNavigate();
  const { listOrders, pageCount } = props;
  const userRole = useSelector((state) => state.user.account.role.name);

  const handlePageClick = (event) => {
    props.setCurrentPage(event.selected + 1);
    props.fetchOrderWithPaginate(event.selected + 1);
  };

  const handleChangeStatusShipping = async (orderId, newStatus) => {
    if (!window.confirm(`Bạn có chắc chắn muốn đổi trạng thái đơn #${orderId} sang "${newStatus}"?`)) return;
    try {
      const res = await changeStatus(orderId, newStatus);
      if (res?.statusCode === 200) toast.success("Thay đổi trạng thái thành công");
      else toast.error("Thay đổi trạng thái thất bại");
      props.fetchOrderWithPaginate(props.currentPage);
    } catch (err) {
      console.error(err);
      toast.error("Có lỗi xảy ra khi cập nhật trạng thái!");
    }
  };

  const handleChangeStatusAdmin = async (orderId, newStatus) => {
    if (!window.confirm(`Bạn có chắc chắn muốn đổi trạng thái đơn #${orderId} sang "${newStatus}"?`)) return;
    try {
      const res = await changeStatusAdmin(orderId, newStatus);
      if (res?.statusCode === 200) toast.success("Thay đổi trạng thái thành công");
      else toast.error("Thay đổi trạng thái thất bại");
      props.fetchOrderWithPaginate(props.currentPage);
    } catch (err) {
      console.error(err);
      toast.error("Có lỗi xảy ra khi cập nhật trạng thái!");
    }
  };

  return (
    <div className="card shadow-lg border-0 rounded-3">
      <div className="card-body p-4">
        <h4 className="card-title fw-bold text-primary mb-4 text-center">📦 Order List</h4>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Address</th>
                <th>Total Price</th>
                <th>Status</th>
                <th>Change Status</th>
                <th>Payment Method</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {listOrders?.length > 0 ? (
                listOrders.map((item, index) => (
                  <tr key={`table-order-${index}`}>
                    <td>{item.id}</td>
                    <td>{item.fullName}</td>
                    <td>{item.phoneNumber}</td>
                    <td>{item.email}</td>
                    <td>{item.address}</td>
                    <td>{item.total_price}</td>
                    <td>
                      <span className="badge bg-success">{item.status}</span>
                    </td>
                    <td>
                      {userRole === "SHIPPER" ? (
                        <div className="d-flex gap-2 justify-content-center">
                          {item.status === "PACKED" && (
                            <>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleChangeStatusShipping(item.id, "SHIPPING")}
                              >
                                Giao hàng
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleChangeStatusShipping(item.id, "DELIVERED")}
                              >
                                Giao thành công
                              </button>
                            </>
                          )}
                          {item.status === "SHIPPING" && (
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleChangeStatusShipping(item.id, "DELIVERED")}
                            >
                              Giao thành công
                            </button>
                          )}
                        </div>
                      ) : (
                        <select
                          value={item.status}
                          className="form-select form-select-sm"
                          onChange={(e) => handleChangeStatusAdmin(item.id, e.target.value)}
                        >
                          <option value="PENDING">Chờ hoàn tất đạt hàng</option>
                          <option value="PAYMENT_PENDING">Chờ thanh toán MOMO</option>
                          <option value="PAID">Đã thanh toán</option>
                          <option value="PLACED">Chờ xác nhận</option>
                          <option value="CONFIRMED">Xác nhận</option>
                          <option value="PACKED">Đóng gói</option>
                          <option value="COMPLETED">Hoàn thành</option>
                          <option value="PAYMENT_FAILED">Thanh toán thất bại</option>
                          <option value="FAILED_DELIVERY">Giao hàng thất bại</option>
                          <option value="CANCELLED">Đã hủy</option>
                        </select>
                      )}
                    </td>
                    <td>{item.paymentMethod}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-info"
                        onClick={() => navigate(`/admins/view-order/${item.id}`)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="text-center text-muted py-4">
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-center mt-4">
          {pageCount > 0 && (
            <ReactPaginate
              nextLabel="Next ›"
              previousLabel="‹ Prev"
              onPageChange={handlePageClick}
              pageCount={pageCount}
              pageRangeDisplayed={3}
              marginPagesDisplayed={2}
              containerClassName="pagination pagination-sm mb-0"
              pageClassName="page-item"
              pageLinkClassName="page-link"
              previousClassName="page-item"
              previousLinkClassName="page-link"
              nextClassName="page-item"
              nextLinkClassName="page-link"
              breakClassName="page-item"
              breakLinkClassName="page-link"
              activeClassName="active"
              forcePage={props.currentPage - 1}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default TableOrder;
