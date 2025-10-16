import ReactPaginate from "react-paginate";

function TableVoucher(props) {
  const { listVouchers, pageCount } = props;

  const handlePageClick = (event) => {
    props.setCurrentPage(event.selected + 1);
    props.fetchCategoryWithPaginate(event.selected + 1);
  };

  return (
    <div className="card shadow-lg border-0 rounded-3">
      <div className="card-body p-4">
        <h4 className="card-title fw-bold text-primary mb-4 text-center">
          🎟️ Voucher List
        </h4>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Description</th>
                <th>Used Account</th>
                <th>Min Order</th>
                <th>Discount %</th>
                <th>Discount Amount</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {listVouchers?.length > 0 ? (
                listVouchers.map((item, index) => (
                  <tr key={`table-voucher-${index}`}>
                    <td>{item.id}</td>
                    <td className="fw-semibold">{item.code}</td>
                    <td>{item.description}</td>
                    <td>{item.usedAcount}</td>
                    <td>{item.minOrder}</td>
                    <td>{item.discountPercent}%</td>
                    <td>{item.discountAmount}</td>
                    <td>{item.startDate}</td>
                    <td>{item.endDate}</td>
                    <td>
                      <span
                        className={`badge ${
                          item.status === "ACTIVE"
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-info"
                          onClick={() => props.handleClickBtnView(item)}
                        >
                          View
                        </button>
                        <button
                          className="btn btn-sm btn-outline-warning"
                          onClick={() => props.handleClickBtnUpdate(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => props.handleClickBtnDelete(item)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="11" className="text-center text-muted py-4">
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-center mt-4">
          {pageCount > 0 && (
            <ReactPaginate
              nextLabel="Next ›"
              previousLabel="‹ Prev"
              onPageChange={handlePageClick}
              pageCount={pageCount}
              pageRangeDisplayed={3}
              marginPagesDisplayed={2}
              containerClassName="pagination pagination-sm mb-0"
              pageClassName="page-item"
              pageLinkClassName="page-link"
              previousClassName="page-item"
              previousLinkClassName="page-link"
              nextClassName="page-item"
              nextLinkClassName="page-link"
              breakClassName="page-item"
              breakLinkClassName="page-link"
              activeClassName="active"
              forcePage={props.currentPage - 1}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default TableVoucher;
