import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { postCreateVariant } from "../../../../../services/apiServices";

function ModalCreateVariant(props) {
  const { show, setShow,productId } = props;

  const handleClose = () => {
    setShow(false);
    setClolor("");
    setSize("");
    setStockQuantity("");
  };

  const [color, setClolor] = useState("");
  const [size, setSize] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");

  const handleSubmitCreateVariant = async () => {
    try {
      if (
        !color?.trim() ||
        !size?.trim() ||
        stockQuantity == null ||
        stockQuantity <= 0
      ) {
        toast.error(
          "Color, size and stock quantity are required and stock must be greater than 0"
        );
        return;
      }

      let data = await postCreateVariant(productId,color, size, stockQuantity);

      if (data && data.statusCode === 201) {
        toast.success("Create Product variant successfully!");
        handleClose();
        await props.fetchAllProductVariants(); // Refresh the user list with pagination    } else {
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
      console.error("Error creating user: ", error);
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
          <Modal.Title>Add new user</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Color</label>
              <input
                type="text"
                className="form-control"
                value={color}
                onChange={(event) => setClolor(event.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Size</label>
              <input
                type="text"
                className="form-control"
                value={size}
                onChange={(event) => setSize(event.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Quantity</label>
              <input
                type="text"
                className="form-control"
                value={stockQuantity}
                onChange={(event) => setStockQuantity(event.target.value)}
              />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSubmitCreateVariant()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalCreateVariant;
