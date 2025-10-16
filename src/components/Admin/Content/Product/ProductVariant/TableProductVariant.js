function TableProductVariant(props) {
  const { listProductVariant } = props;
  return (
    <>
      <table className="table table-hover table-bordered">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Color</th>
            <th scope="col">Size</th>
            <th scope="col">Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {listProductVariant &&
            listProductVariant.length > 0 &&
            listProductVariant.map((item, index) => {
              return (
                <tr key={`table-user-${index}`}>
                  <td>{item.id}</td>
                  <td>{item.color}</td>
                  <td>{item.size}</td>
                  <td>{item.stockQuantity}</td>

                  <td>
                    <button className="btn btn-secondary">View</button>
                    <button
                      className="btn btn-warning mx-3"
                      onClick={() => {
                        props.handleClickBtnUpdate(item);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        props.handleClickBtnDelete(item);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          {listProductVariant && listProductVariant.length === 0 && (
            <tr>
              {" "}
              <td colSpan="4" className="text-center">
                Not found data
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}

export default TableProductVariant;
