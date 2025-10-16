import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "./ManageVoucher.scss";
import _ from "lodash";

function ModalViewVoucher(props) {
  const { show, setShow, dataView } = props;

  const handleClose = () => {
    setShow(false);
    setCode("");
    setDescription("");
    setMinOrder(0);
    setDiscountAmount(0);
    setDiscountPercent(0);
    setStartDate("");
    setEndDate("");
    setStatus("");
    setUsedCount(0);
    props.resetViewData();
  };

  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [usedCount, setUsedCount] = useState(0);
  const [minOrder, setMinOrder] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  

  useEffect(() => {
    if (!_.isEmpty(dataView)) {
      setCode(dataView.code);
      setDescription(dataView.description);
      setMinOrder(dataView.minOrder);
      setUsedCount(dataView.usedCount);
      setDiscountPercent(dataView.discountPercent);
      setDiscountAmount(dataView.discountAmount);
      setStatus(dataView.status);
      setStartDate(dataView.startDate);
      setEndDate(dataView.endDate);
    }
  }, [dataView]);

  return (
    <>
      <Modal
        backdrop="static"
        show={show}
        onHide={handleClose}
        size="xl"
        className="modal-add-user"
      >
        <Modal.Header closeButton>
          <Modal.Title>Update user</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
           <div className="col-md-8">
              <label className="form-label">Code</label>
              <input
                type="text"
                className="form-control"
                value={code}
                onChange={(event) => setCode(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Description</label>
              <input
                type="text"
                className="form-control"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">UsedCount</label>
              <input
                type="text"
                className="form-control"
                value={usedCount}
                onChange={(event) => setUsedCount(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Min Order</label>
              <input
                type="number"
                className="form-control"
                value={minOrder}
                onChange={(event) => setMinOrder(Number(event.target.value))}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Discount Amount</label>
              <input
                type="number"
                className="form-control"
                value={discountAmount}
                onChange={(event) => setDiscountAmount(Number(event.target.value))}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Discount Percent</label>
              <input
                type="number"
                className="form-control"
                value={discountPercent}
                onChange={(event) => setDiscountPercent(Number(event.target.value))}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                className="form-control"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">End Date</label>
              <input
                type="date"
                className="form-control"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Status</label>
              <div>
                <input
                  type="radio"
                  id="status-true"
                  name="status"
                  value="true"
                  checked={status === true}
                  onChange={() => setStatus(Boolean(true))}
                />
                <label htmlFor="status-true">True</label>

                <input
                  type="radio"
                  id="status-false"
                  name="status"
                  value="false"
                  checked={status === false}
                  onChange={() => setStatus(false)}
                  style={{ marginLeft: "10px" }}
                />
                <label htmlFor="status-false">False</label>
              </div>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalViewVoucher;
