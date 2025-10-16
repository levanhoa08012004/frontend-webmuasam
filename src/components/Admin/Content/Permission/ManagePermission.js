import { FcPlus } from "react-icons/fc";
import { useState, useEffect } from "react";
import "./ManagePermission.scss";
import { getAllPermissions } from "../../../../services/apiServices";
import TablePermission from "./TablePermission";
import ModalCreatePermission from "./ModalCreatePermission";
import ModalUpdatePermission from "./ModalUpdatePermission";
import ModalDeletePermission from "./ModalDeletePermission";

function ManagePermission(props) {
  const LIMIT_PERMISSION = 10;
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [showModalCreate, setShowModalCreate] = useState(false);
  const [showModalUpdate, setShowModalUpdate] = useState(false);
  const [dataUpdate, setDataUpdate] = useState({});
  const [dataDelete, setDataDelete] = useState({});

  const [showModalDelete, setShowModalDelete] = useState(false);
  const [listPermissions, setListPermissions] = useState([]);

  useEffect(() => {
    fetchPermissionWithPaginate(1);
  }, []);

  
  const fetchPermissionWithPaginate = async (page) => {
    let res = await getAllPermissions(page, LIMIT_PERMISSION);
    if (res && res.data && res.data.result) {
      setListPermissions(res.data.result);
      setPageCount(res.data.meta.pages);
    }
  };

  const handleClickBtnUpdate = (permission) => {
    setShowModalUpdate(true);
    setDataUpdate(permission);
  };

  const resetUpdateData = () => {
    setDataUpdate({});
  };
  const handleClickBtnDelete = (permission) => {
    setShowModalDelete(true);
    setDataDelete(permission);
  };
  return (
    <div className="manage-user-container">
      <div className="title">Manage Permission</div>
      <div className="users-content">
        <div className="btn-add-new">
          <button
            className="btn btn-primary"
            onClick={() => setShowModalCreate(true)}
          >
            <FcPlus />
            Add new Permission
          </button>
        </div>
        <div className="table-users-container">
          <TablePermission
            listPermissions={listPermissions}
            handleClickBtnUpdate={handleClickBtnUpdate}
            handleClickBtnDelete={handleClickBtnDelete}
            fetchPermissionWithPaginate={fetchPermissionWithPaginate}
            pageCount={pageCount}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
        <ModalCreatePermission
          show={showModalCreate}
          setShow={setShowModalCreate}
          fetchPermissionWithPaginate={fetchPermissionWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalUpdatePermission
          show={showModalUpdate}
          setShow={setShowModalUpdate}
          dataUpdate={dataUpdate}
          resetUpdateData={resetUpdateData}
          fetchPermissionWithPaginate={fetchPermissionWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalDeletePermission
          show={showModalDelete}
          setShow={setShowModalDelete}
          dataDelete={dataDelete}
          fetchPermissionWithPaginate={fetchPermissionWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default ManagePermission;
