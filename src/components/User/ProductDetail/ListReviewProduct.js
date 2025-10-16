import { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import avatar from "../../../assets/avatar-default.jpg";
import { getAllReviewByProductId } from "../../../services/apiServices";
import "./ListReviewProduct.scss";

function ListReviewProduct(props) {
  const { page, limit, productId } = props;

  const [reviews, setReview] = useState([]);
  const [currentPage, setCurrentPage] = useState(page || 0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (productId) {
      fetchAllReview(currentPage, limit, productId);
    }
  }, [productId, currentPage, limit]);

  const fetchAllReview = async (page, limit, productId) => {
    //    console.log("productId",productId);

    let res = await getAllReviewByProductId(page, limit, productId);
    if (res && res.data && res.data.result) {
      setReview(res.data.result);
      setTotalPages(res.data.meta.pages);
      console.log(res);
    }
  };
  const handlePageClick = (event) => {
    setCurrentPage(+event.selected + 1);
  };

  return (
    <div className="container-review">
      <div className="reivew-name">
        <h3>Đánh giá sản phẩm</h3>
      </div>
      <div className="container-card">
        {reviews.map((review) => (
          <div>
            <div className="review-header">
              <div className="review-avatar">
                <img
                  src={
                    review.user?.image
                      ? `data:image/jpeg;base64,${review.user.image}`
                      : avatar
                  }
                  alt="avatar"
                />
              </div>
              <div className="review-info">
                <span className="review-username">{review.user?.username}</span>
                <span className="review-rating">
                  {"★".repeat(review.rating)}
                </span>
                <span className="review-meta">
                  {review.createdAt
                    ? new Date(review.createdAt).toLocaleString("vi-VN", {
                        timeZone: "Asia/Ho_Chi_Minh",
                      })
                    : ""}
                </span>
                <div className="review-comment">
              
              <p>Đánh giá : {review.comment}</p>
            </div>

            <div className="review-images">
              {review.imageBase?.map((item, idx) => (
                <img
                  key={idx}
                  src={`data:image/jpeg;base64,${item}`}
                  alt={`img-${idx}`}
                />
              ))}
            </div>
              </div>
              
            </div>

            
          </div>
        ))}
      </div>
      <div className="page-pagination">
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
          forcePage={currentPage - 1}
        />
      </div>
    </div>
  );
}

export default ListReviewProduct;
