import { useEffect, useState } from "react";
import { FcPlus } from "react-icons/fc";
import { getAllProducts } from "../../../../services/apiServices";
import TableProduct from "./TableProduct";
import { useNavigate } from "react-router-dom"; // Sửa lỗi ở đây: import useNavigate thay vì Navigate
import DeleteProduct from "./DeleteProduct";
import "./ManageProduct.scss";

function ManageProduct() {
  const navigate = useNavigate(); // Sử dụng useNavigate để điều hướng
  const LIMIT_PRODUCT = 10;
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [showModalDeleteProduct, setShowModalDeleteProduct] = useState(false);
  const [dataDelete, setDataDelete] = useState({});
  const handleClickBtnDelete = (product) => {
    setDataDelete(product);
    setShowModalDeleteProduct(true);
  };

  const [listProduct, setListProduct] = useState([]);

  useEffect(() => {
    fetchProductsWithPaginate(1);
  }, []);
  const fetchProductsWithPaginate = async (page) => {
    let res = await getAllProducts(
      undefined, // name
      undefined, // minPrice
      undefined, // maxPrice
      undefined, // categoryId
      page, // page
      LIMIT_PRODUCT, // limit
      undefined
    );
    if (res && res.data && res.data.result) {
      setListProduct(res.data.result);
      setPageCount(res.data.meta.pages);
    }
  };
  const handleCreateProduct = () => {
    navigate("/admins/create-products");
  };
  const handleClickBtnUpdate = (product) => {
    navigate(`/admins/update-product/${product.id}`);
  };

  return (
    <div className="manage-product-container">
      <div className="title">Manage Product</div>
      <div className="product-content">
        <div className="btn-add-new">
          <button
            className="btn btn-primary"
            onClick={() => handleCreateProduct()}
          >
            <FcPlus />
            Add New Product
          </button>
        </div>
        <div className="table-products-container">
          <TableProduct
            listProducts={listProduct}
            handleClickBtnUpdate={handleClickBtnUpdate}
            handleClickBtnDelete={handleClickBtnDelete}
            fetchProductsWithPaginate={fetchProductsWithPaginate}
            pageCount={pageCount}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />

          <DeleteProduct
            show={showModalDeleteProduct}
            setShow={setShowModalDeleteProduct}
            dataDelete={dataDelete}
            fetchProductsWithPaginate={fetchProductsWithPaginate}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
}

export default ManageProduct;
