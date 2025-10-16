import { FcPlus } from "react-icons/fc";
import { useState, useEffect } from "react";
import "./ManageVoucher.scss";
import { getAllVoucher } from "../../../../services/apiServices";
import TableVoucher from "./TableVoucher";
import ModalCreateVoucher from "./ModalCreateVoucher";
import ModalUpdateVoucher from "./ModalUpdateVoucher";
import ModalDeleteVoucher from "./ModalDeleteVoucher";
import ModalViewVoucher from "./ModalViewVoucher";
import { toast } from "react-toastify";

function ManageVoucher(props) {
  const LIMIT_VOUCHER = 10;
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [showModalCreate, setShowModalCreate] = useState(false);
  const [showModalUpdate, setShowModalUpdate] = useState(false);
  const [dataUpdate, setDataUpdate] = useState({});
  const [dataDelete, setDataDelete] = useState({});
  const [showModalViewVoucher, setShowModalViewVoucher] = useState(false);
  const [dataView, setDataView] = useState({});

  const [showModalDelete, setShowModalDelete] = useState(false);
  const [listVouchers, setListVouchers] = useState([]);

  const resetViewData = () => setDataView({});

  useEffect(() => {
    fetchVoucherWithPaginate(1);
  }, []);

  const fetchVoucherWithPaginate = async (page) => {
    try{
    let res = await getAllVoucher(page, LIMIT_VOUCHER);
    if (res && res.data && res.data.result) {
      setListVouchers(res.data.result);
      setPageCount(res.data.meta.pages);
    }
  }catch (error) {
      // Xử lý lỗi từ backend
      if (error.response) {
        // Backend trả về lỗi như 401, 400
        toast.error(error.response.data.message || error.response.data || "Lỗi không tải được voucher");
      } else {
        toast.error(error.message || "Something went wrong");
      }
      console.error("Voucher error:", error);
    } 
  };

  const handleClickBtnUpdate = (category) => {
    setShowModalUpdate(true);
    setDataUpdate(category);
  };

  const resetUpdateData = () => {
    setDataUpdate({});
  };
   const handleClickBtnView = (voucher) => {
    setShowModalViewVoucher(true);
    setDataView(voucher);
  };
  const handleClickBtnDelete = (category) => {
    setShowModalDelete(true);
    setDataDelete(category);
  };
  return (
    <div className="manage-user-container">
      <div className="title">Manage Voucher</div>
      <div className="users-content">
        <div className="btn-add-new">
          <button
            className="btn btn-primary"
            onClick={() => setShowModalCreate(true)}
          >
            <FcPlus />
            Add new Voucher
          </button>
        </div>
        <div className="table-users-container">
          <TableVoucher
            listVouchers={listVouchers}
            handleClickBtnUpdate={handleClickBtnUpdate}
            handleClickBtnDelete={handleClickBtnDelete}
            fetchVoucherWithPaginate={fetchVoucherWithPaginate}
            pageCount={pageCount}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            handleClickBtnView={handleClickBtnView}
          />
        </div>
        <ModalCreateVoucher
          show={showModalCreate}
          setShow={setShowModalCreate}
          fetchVoucherWithPaginate={fetchVoucherWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalViewVoucher
          show={showModalViewVoucher}
          setShow={setShowModalViewVoucher}
          dataView={dataView}
          resetViewData={resetViewData}
        />
        <ModalUpdateVoucher
          show={showModalUpdate}
          setShow={setShowModalUpdate}
          dataUpdate={dataUpdate}
          resetUpdateData={resetUpdateData}
          fetchVoucherWithPaginate={fetchVoucherWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalDeleteVoucher
          show={showModalDelete}
          setShow={setShowModalDelete}
          dataDelete={dataDelete}
          fetchVoucherWithPaginate={fetchVoucherWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default ManageVoucher;
