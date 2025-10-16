import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import {
  createNewVoucher,
} from "../../../../services/apiServices";

function ModalCreateVoucher(props) {
  const { show, setShow } = props;

  const handleClose = () => {
    setShow(false);
    setCode("");
    setDescription("");
    setMinOrder(0);
    setDiscountAmount(0);
    setDiscountPercent(0);
    setStartDate("");
    setEndDate("");
  };

  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [minOrder, setMinOrder] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSubmitCreateVoucher = async () => {
    try {
      let data = await createNewVoucher(
        code,
        description,
        minOrder,
        discountPercent,
        discountAmount,
        startDate,
        endDate
      );

      if (data && data.statusCode === 201) {
        toast.success("Create Voucher successfully!");
        handleClose();
        props.setCurrentPage(1); // Reset to the first page
        await props.fetchVoucherWithPaginate(1); // Refresh the user list with pagination    } else {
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
          <Modal.Title>Add new Voucher</Modal.Title>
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
                onChange={(event) => setMinOrder(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Discount Amount</label>
              <input
                type="number"
                className="form-control"
                value={discountAmount}
                onChange={(event) => setDiscountAmount(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Discount Percent</label>
              <input
                type="number"
                className="form-control"
                value={discountPercent}
                onChange={(event) => setDiscountPercent(event.target.value)}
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
            
            
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSubmitCreateVoucher()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalCreateVoucher;
