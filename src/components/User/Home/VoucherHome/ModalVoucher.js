import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import { IoTicketOutline } from "react-icons/io5";
import "./ModalVoucher.scss";

function ModalVoucher(props) {
  const { show, setShow, voucher, handleCopy } = props;
  const [voucherShow, setVoucherShow] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleClose = () => {
    setShow(false);
    setVoucherShow(null);
    setCopied(false); // reset khi đóng modal
  };

  useEffect(() => {
    if (show) {
      setVoucherShow(voucher);
    }
  }, [show, voucher]);

  const handleCopyClick = async (code) => {
    await handleCopy(code); // gọi hàm copy từ props
    setCopied(true); // đổi nút
    setTimeout(() => setCopied(false), 3000); // reset sau 3s
  };

  return (
    <Modal
      backdrop="static"
      show={show}
      onHide={handleClose}
      size="xl"
      className="modal-voucher"
    >
      <Modal.Header closeButton>
        <span>
          NHẬP MÃ : {voucherShow?.code ?? ""}
        </span>
      </Modal.Header>
      <Modal.Body>
          {voucherShow ? (
            <div className="voucher-item">
              <div className="voucher-content">
                <span>Mã khuyến mãi: {voucherShow?.code}</span>
                <div>
                  <span>{voucherShow?.endDate ?? ""}</span>
                </div>
              </div>
              <div className="voucher-box">
                <ul className="voucher-condition">
                  <li>{voucherShow?.description ?? ""}</li>
                  <li>
                    Mua tối thiểu{" "}
                    {(voucherShow?.minOrder ?? 0).toLocaleString("en-US")}đ
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            "Không có voucher nào"
          )}
          {voucherShow && (
          <div className="button-view">
            <button onClick={handleClose}>Đóng</button>
            {copied ? (
              <button className="button-active">Đã sao chép</button>
            ) : (
              <button onClick={() => handleCopyClick(voucherShow.code)}>
                Sao chép
              </button>
            )}
          </div>
        )}

        
      </Modal.Body>
    </Modal>
  );
}

export default ModalVoucher;
