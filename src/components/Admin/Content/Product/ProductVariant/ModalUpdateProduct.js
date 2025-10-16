import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import _ from "lodash";
import { putUpdateVariant } from "../../../../../services/apiServices";

function ModalUpdateVariant(props) {
  const { show, setShow, dataUpdate, productId } = props;

  const handleClose = () => {
    setShow(false);
    setColor("");
    setSize("");
    setStockQuantity("");
    props.resetUpdateData();
  };

  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");

  useEffect(() => {
    if (!_.isEmpty(dataUpdate)) {
      setColor(dataUpdate.color);
      setSize(dataUpdate.size);
      setStockQuantity(dataUpdate.stockQuantity);
    }
  }, [dataUpdate]);

  const handleSubmitUpdateVariant = async () => {
    try {
      let data = await putUpdateVariant(productId,dataUpdate.id, color, size, stockQuantity);

      if (data && data.statusCode === 200) {
        toast.success("Update Product Variant successfully!");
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
      console.error("Error update Product Variant: ", error);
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
          <Modal.Title>Update Variant</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: "0 !important" }}>
          <form className="row g-3" style={{ padding: "0 !important" }}>
            <div className="col-md-6">
              <label className="form-label">Color</label>
              <input
                type="text"
                className="form-control"
                value={color}
              
                onChange={(event) => setColor(event.target.value)}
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
          <Button variant="primary" onClick={() => handleSubmitUpdateVariant()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalUpdateVariant;
