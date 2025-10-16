import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import _ from "lodash";
import { updateVoucher } from "../../../../services/apiServices";

function ModalUpdateVoucher(props) {
  const { show, setShow, dataUpdate } = props;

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
    props.resetUpdateData();
  };

  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [minOrder, setMinOrder] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    if (!_.isEmpty(dataUpdate)) {
      setCode(dataUpdate.code);
      setDescription(dataUpdate.description);
      setMinOrder(Number(dataUpdate.minOrder));
      setDiscountPercent(Number(dataUpdate.discountPercent));
      setDiscountAmount(Number(dataUpdate.discountAmount));
      setStatus(Boolean(dataUpdate.status));
      setStartDate(dataUpdate.startDate);
      setEndDate(dataUpdate.endDate);
    }
  }, [dataUpdate]);

  const handleSubmitUpdateVoucher = async () => {
    try {
      let data = await updateVoucher(
        dataUpdate.id,
        code,
        description,
        minOrder,
        discountPercent,
        discountAmount,
        startDate,
        endDate,
        status
      );

      if (data && data.statusCode === 200) {
        toast.success("Update Voucher successfully!");
        handleClose();
        await props.fetchVoucherWithPaginate(props.currentPage); // Refresh the user list with pagination    } else {
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong!");
      }
      console.error("Error creating Voucher: ", error);
    }
  };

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
          <Modal.Title>Update Voucher</Modal.Title>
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
          <Button variant="primary" onClick={() => handleSubmitUpdateVoucher()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalUpdateVoucher;
