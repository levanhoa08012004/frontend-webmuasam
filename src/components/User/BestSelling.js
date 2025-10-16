import { useEffect, useState } from "react";
import "./BestSelling.scss";

import { getBestSellingProducts } from "../../services/apiServices";
import ReactPaginate from "react-paginate";
import ProductCard from "./ProductCard";

function BestSelling(props) {
  const { page, limit, name, minPrice, maxPrice, categoryId, usePagination,sort } =
    props;

  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(page || 1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchBestSelling(currentPage, limit, name, minPrice, maxPrice, categoryId, sort);
  }, [currentPage, limit, name, minPrice, maxPrice, categoryId, sort]);

  const fetchBestSelling = async (
    page,
    limit,
    name,
    minPrice,
    maxPrice,
    categoryId,
    sort

  ) => {
    let res = await getBestSellingProducts(
      name,
      minPrice,
      maxPrice,
      categoryId,
      page,
      limit,
      sort
    );

    if (res && res.data && res.data.result) {
      setProducts(res.data.result);
      console.log("Fetch best selling products successfully:", res.data.result,categoryId);
      setTotalPages(res.data.meta.pages);
    }
  };
  const handlePageClick = (event) => {
    setCurrentPage(+event.selected + 1);
  };

  return (
    <div className="container-best">
      <div className="best-name">
        <h3>TOP SẢN PHẨM BÁN CHẠY TẠI CỬA HÀNG</h3>
      </div>
      <div className="container-card">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="page-pagination">
        {usePagination && (
          <ReactPaginate
            nextLabel=">"
            onPageChange={handlePageClick}
            pageRangeDisplayed={3}
            marginPagesDisplayed={2}
            pageCount={totalPages}
            previousLabel="<"
            pageClassName="page-item"
            pageLinkClassName="page-link"
            previousClassName="page-item"
            previousLinkClassName="page-link"
            nextClassName="page-item"
            nextLinkClassName="page-link"
            breakLabel="..."
            breakClassName="page-item"
            breakLinkClassName="page-link"
            containerClassName="pagination"
            activeClassName="active"
            renderOnZeroPageCount={null}
            forcePage={currentPage-1}
          />
        )}
      </div>
    </div>
  );
}

export default BestSelling;
