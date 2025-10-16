import { useEffect, useState } from "react";
import { getAllVoucher } from "../../../../services/apiServices";
import { IoTicketSharp } from "react-icons/io5";
import ModalVoucher from "./ModalVoucher";
import "./VoucherHome.scss";


function VoucherHome() {
  const [show, setShow] = useState(false);
  const [listVoucher, setListVoucher] = useState([]);
  const [copiedCode, setCopiedCode] = useState(""); // ✅ lưu mã nào vừa copy
  const [voucher, setVoucher] = useState({});

  const fetchAllVoucher = async () => {
    try {
      let res = await getAllVoucher(1, 4);
      setListVoucher(res.data.result);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllVoucher();
  }, []);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(""), 3000); // 3s sau reset
    } catch (error) {
      console.log(error);
    }
  };

  const handleShowVoucher = (item) => {
    setShow(true);
    setVoucher(item);
  };

  return (
    
    <div className="voucher-list">
        
      {listVoucher && listVoucher.length > 0
        ? listVoucher.map((item, index) => (
            <div className="voucher-item" key={`voucher-${index}`}>
              <div className="item-icon">
                <IoTicketSharp />
              </div>
              <div className="item-content">
                <span>NHẬP MÃ: {item.code}</span>
                <span>
                  Mã giảm {item.description} cho đơn hàng tối thiểu {item.minOrder}
                </span>
                <div className="item-button">
                  {copiedCode === item.code ? (
                    <button className="button-active">Đã sao chép</button>
                  ) : (
                    <button onClick={() => handleCopy(item.code)}>Sao chép</button>
                  )}
                  <button className="button-con" onClick={() => handleShowVoucher(item)}>
                    Điều kiện
                  </button>
                </div>
              </div>
            </div>
          ))
        : ""}
      <ModalVoucher
        show={show}
        setShow={setShow}
        voucher={voucher}
        handleCopy={handleCopy}
      />
    </div>
  );
}

export default VoucherHome;
