import { FcPlus } from "react-icons/fc";
import { useState, useEffect } from "react";
import "./ManageCategory.scss";
import { getAllCategories } from "../../../../services/apiServices";
import TableCategory from "./TableCategory";
import ModalCreateCategory from "./ModalCreateCategory";
import ModalUpdateCategory from "./ModalUpdateCategory";
import ModalDeleteCategory from "./ModalDeleteCategory";

function ManageCategory(props) {
  const LIMIT_CATEGORY = 10;
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [showModalCreate, setShowModalCreate] = useState(false);
  const [showModalUpdate, setShowModalUpdate] = useState(false);
  const [dataUpdate, setDataUpdate] = useState({});
  const [dataDelete, setDataDelete] = useState({});

  const [showModalDelete, setShowModalDelete] = useState(false);
  const [listCategories, setListCategories] = useState([]);

  useEffect(() => {
    fetchCategoryWithPaginate(1);
  }, []);

  
  const fetchCategoryWithPaginate = async (page) => {
    let res = await getAllCategories(page, LIMIT_CATEGORY);
    if (res && res.data && res.data.result) {
      setListCategories(res.data.result);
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
      <div className="title">Manage category</div>
      <div className="users-content">
        <div className="btn-add-new">
          <button
            className="btn btn-primary"
            onClick={() => setShowModalCreate(true)}
          >
            <FcPlus />
            Add new category
          </button>
        </div>
        <div className="table-users-container">
          <TableCategory
            listCategories={listCategories}
            handleClickBtnUpdate={handleClickBtnUpdate}
            handleClickBtnDelete={handleClickBtnDelete}
            fetchCategoryWithPaginate={fetchCategoryWithPaginate}
            pageCount={pageCount}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
        <ModalCreateCategory
          show={showModalCreate}
          setShow={setShowModalCreate}
          fetchCategoryWithPaginate={fetchCategoryWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalUpdateCategory
          show={showModalUpdate}
          setShow={setShowModalUpdate}
          dataUpdate={dataUpdate}
          resetUpdateData={resetUpdateData}
          fetchCategoryWithPaginate={fetchCategoryWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <ModalDeleteCategory
          show={showModalDelete}
          setShow={setShowModalDelete}
          dataDelete={dataDelete}
          fetchCategoryWithPaginate={fetchCategoryWithPaginate}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default ManageCategory;
