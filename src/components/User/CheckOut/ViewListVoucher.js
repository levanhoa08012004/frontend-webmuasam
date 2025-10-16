import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import { getAllVoucher } from "../../../services/apiServices";
import { IoTicketOutline } from "react-icons/io5";
import "./ViewListVoucher.scss";

function ViewListVoucher(props) {
  const { show, setShow } = props;
  const [page, setPage] = useState(1);
  const LIMIT_VOUCHER = 3;
  const [listVoucherShow, setListVoucherShow] = useState([]);

  const handleClose = () => {
    setShow(false);
    setListVoucherShow([]);
    setPage(1);
  };

  const fetchGetVouchers = async (page, LIMIT_VOUCHER) => {
    try {
      const res = await getAllVoucher(page, LIMIT_VOUCHER);
      console.log(res);
      const { meta, result } = res.data;
      setListVoucherShow([...listVoucherShow, ...result]);
      setPage(meta.page + 2);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (show) {
      fetchGetVouchers(1, LIMIT_VOUCHER);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  return (
    <>
      <Modal
        backdrop="static"
        show={show}
        onHide={handleClose}
        size="xl"
        className="modal-voucher"
      >
        <Modal.Header closeButton>
          <Modal.Title>Mã giảm giá của shop</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="vouchers">
            {listVoucherShow && listVoucherShow.length > 0
              ? listVoucherShow.map((item, index) => (
                  <div className="voucher-item" key={`voucher-${index}`}>
                    <div className="voucher-content">
                      <span>
                        <IoTicketOutline />
                      </span>
                      <div>
                        <span>{item.code}</span>
                        <span>{item.endDate}</span>
                      </div>
                    </div>
                    <div className="voucher-box">
                      <ul className="voucher-condition">
                      <li>{item.description}</li>
                      <li>
                        Mua tối thiểu {item.minOrder.toLocaleString("en-US")}đ
                      </li>
                    </ul>
                    <button onClick={() => props.handleApplyVoucher(item.code)}>
                      Áp dụng
                    </button>
                    </div>
                  </div>
                ))
              : "Không có voucher nào"}
          </div>
          <div className="button-view"><button onClick={() => fetchGetVouchers(page, LIMIT_VOUCHER)}>
            Xem thêm
          </button></div>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default ViewListVoucher;
