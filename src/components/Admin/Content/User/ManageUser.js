import ModalCreateUser from "./ModalCreateUser";
import { FcPlus } from "react-icons/fc";
import { useState, useEffect } from "react";
import { getAllUsersWithPaginate } from "../../../../services/apiServices";
import ModalUpdateUser from "./ModalUpdateUser";
import ModalDeleteUser from "./ModalDeleteUser";
import TableUserPaginate from "./TableUserPaginate";
import ModalViewUser from "./ModalViewUser";

function ManageUser() {
  const LIMIT_USER = 5;
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [showModalUpdateUser, setShowModalUpdateUser] = useState(false);
  const [showModalViewUser, setShowModalViewUser] = useState(false);
  const [dataView, setDataView] = useState({});
  const [dataUpdate, setDataUpdate] = useState({});
  const [dataDelete, setDataDelete] = useState({});

  const [showModalDeleteUser, setShowModalDeleteUser] = useState(false);
  const [listUsers, setListUsers] = useState([]);

  useEffect(() => {
    fetchUsersWithPaginate(1);
  }, []);

  const fetchUsersWithPaginate = async (page) => {
    let res = await getAllUsersWithPaginate(page, LIMIT_USER);
    if (res?.data?.result) {
      setListUsers(res.data.result);
      setPageCount(res.data.meta.pages);
    }
  };

  const handleClickBtnUpdate = (user) => {
    setShowModalUpdateUser(true);
    setDataUpdate(user);
  };

  const handleClickBtnView = (user) => {
    setShowModalViewUser(true);
    setDataView(user);
  };

  const resetUpdateData = () => setDataUpdate({});
  const resetViewData = () => setDataView({});
  const handleClickBtnDelete = (user) => {
    setShowModalDeleteUser(true);
    setDataDelete(user);
  };

  return (
    <div className="container-fluid py-4" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="title">User Management</h2>
        </div>
        <button
          className="btn btn-success shadow-sm px-4 py-2 d-flex align-items-center gap-2"
          style={{ fontWeight: "500" }}
          onClick={() => setShowModal(true)}
        >
          <FcPlus size={22} />
          Add New User
        </button>
      </div>

      {/* Card with Table */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          <TableUserPaginate
            listUsers={listUsers}
            handleClickBtnView={handleClickBtnView}
            handleClickBtnUpdate={handleClickBtnUpdate}
            handleClickBtnDelete={handleClickBtnDelete}
            fetchUsersWithPaginate={fetchUsersWithPaginate}
            pageCount={pageCount}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      </div>

      {/* Modals */}
      <ModalCreateUser
        show={showModal}
        setShow={setShowModal}
        fetchUsersWithPaginate={fetchUsersWithPaginate}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <ModalViewUser
        show={showModalViewUser}
        setShow={setShowModalViewUser}
        dataView={dataView}
        resetViewData={resetViewData}
      />
      <ModalUpdateUser
        show={showModalUpdateUser}
        setShow={setShowModalUpdateUser}
        dataUpdate={dataUpdate}
        resetUpdateData={resetUpdateData}
        fetchUsersWithPaginate={fetchUsersWithPaginate}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <ModalDeleteUser
        show={showModalDeleteUser}
        setShow={setShowModalDeleteUser}
        dataDelete={dataDelete}
        fetchUsersWithPaginate={fetchUsersWithPaginate}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default ManageUser;
