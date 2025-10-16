import ReactPaginate from "react-paginate";

function TableUserPaginate(props) {
  const { listUsers, pageCount } = props;

  const handlePageClick = (event) => {
    props.setCurrentPage(event.selected + 1);
    props.fetchUsersWithPaginate(event.selected + 1);
  };

  return (
    <div className="card shadow-lg border-0 rounded-3">
      <div className="card-body">
        <h4 className="card-title fw-bold text-primary mb-4 text-center">
          📋 User List
        </h4>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>UserName</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Address</th>
                <th style={{ width: "220px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {listUsers?.length > 0 ? (
                listUsers.map((item, index) => (
                  <tr key={`table-user-${index}`}>
                    <td>{item.id}</td>
                    <td className="fw-semibold">{item.username}</td>
                    <td>{item.email}</td>
                    <td>
                      <span
                        className={`badge ${
                          item.gender === "MALE"
                            ? "bg-primary"
                            : "bg-danger"
                        }`}
                      >
                        {item.gender}
                      </span>
                    </td>
                    <td>{item.address}</td>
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
                  <td colSpan="6" className="text-center text-muted py-4">
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="d-flex justify-content-center mt-4">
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
        </div>
      </div>
    </div>
  );
}

export default TableUserPaginate;
