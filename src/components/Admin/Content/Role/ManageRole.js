import { FcPlus } from "react-icons/fc";
import { useState, useEffect } from "react";
import "./ManageRole.scss";
import TableRole from "./TableRole";
import ModalCreateRole from "./ModalCreateRole";
import ModalDeleteRole from "./ModalDeleteRole";
import ModalUpdateRole from "./ModalUpdateRole";
import { getAllRoles } from "../../../../services/apiServices";


function ManageRole(props) {
  const LIMIT_ROLE = 10;
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [showModalCreate, setShowModalCreate] = useState(false);
  const [showModalUpdate, setShowModalUpdate] = useState(false);
  const [dataUpdate, setDataUpdate] = useState({});
  const [dataDelete, setDataDelete] = useState({});

  const [showModalDelete, setShowModalDelete] = useState(false);
  const [listRoles, setListRoles] = useState([]);

  useEffect(() => {
    fetchRoleWithPaginate(1);
  }, []);

  
  const fetchRoleWithPaginate = async (page) => {
    let res = await getAllRoles(page, LIMIT_ROLE);
    if (res && res.data && res.data.result) {
      setListRoles(res.data.result);
      setPageCount(res.data.meta.pages);
    }
  };

  const handleClickBtnUpdate = (category) => {
    setShowModalUpdate(true);
    setDataUpdate(category);
  };

  const resetUpdateData = () => {
    setDataUpdate({});
  };
  const handleClickBtnDelete = (category) => {
    setShowModalDelete(true);
    setDataDelete(category);
  };
  return (
    <div className="manage-user-container">
      <div className="title">Manage Role</div>
      <div className="users-content">
        <div className="btn-add-new">
          <button
            className="btn btn-primary"
            onClick={() => setShowModalCreate(true)}
          >
            <FcPlus />
            Add new Role
          </button>
        </div>
        <div className="table-users-container">
          <TableRole
            listRoles={listRoles}
            handleClickBtnUpdate={handleClickBtnUpdate}
            handleClickBtnDelete={handleClickBtnDelete}
            fetchRoleWithPaginate={fetchRoleWithPaginate}
            pageCount={pageCount}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
        <ModalCreateRole
          show={showModalCreate}
          setShow={setShowModalCreate}
          fetchRoleWithPaginate={fetchRoleWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalUpdateRole
          show={showModalUpdate}
          setShow={setShowModalUpdate}
          dataUpdate={dataUpdate}
          resetUpdateData={resetUpdateData}
          fetchRoleWithPaginate={fetchRoleWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalDeleteRole
          show={showModalDelete}
          setShow={setShowModalDelete}
          dataDelete={dataDelete}
          fetchRoleWithPaginate={fetchRoleWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default ManageRole;
