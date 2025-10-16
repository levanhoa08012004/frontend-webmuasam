import { useState, useEffect } from "react";
import "./ManageOrder.scss";
import TableOrder from "./TableOrder";
import { getAllOrders } from "../../../../services/apiServices";


function ManageOrder(props) {
  const LIMIT_PERMISSION = 10;
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);


  const [listOrders, setListOrders] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchOrderWithPaginate(1);
  }, []);

  
  const fetchOrderWithPaginate = async (page) => {
    let res = await getAllOrders(page, LIMIT_PERMISSION,status);
    if (res && res.data && res.data.result) {
      setListOrders(res.data.result);
      setPageCount(res.data.meta.pages);
    }
  };




 
  return (
    <div className="manage-user-container">
      <div className="title">Manage Order</div>
      <div className="users-content">
        <div className="btn-add-new">
          
        </div>
        <div className="table-users-container">
          <TableOrder
            listOrders={listOrders}
            fetchOrderWithPaginate={fetchOrderWithPaginate}
            pageCount={pageCount}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
        
      </div>
    </div>
  );
}

export default ManageOrder;
