import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { deleteVariant } from "../../../../../services/apiServices";

function ModalDeleteVariant(props) {
  const { show, setShow, dataDelete } = props;

  const handleClose = () => setShow(false);

  const handleConfirmDelete = async () => {
    let data = await deleteVariant(dataDelete.id);
    if (data) {
      toast.success("delete Product Variant successfully!");
      await props.fetchAllProductVariants(); // Refresh the user list with pagination
    } else {
      toast.error(data);
    }
    handleClose();
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete the Product Variant?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure to delete this Product Variant. Color ={" "}
          <b>{dataDelete && dataDelete.color ? dataDelete.color : ""} </b>
            , Size = <b>{dataDelete && dataDelete.size ? dataDelete.size : ""} </b>
            
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              handleConfirmDelete();
            }}
          >
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ModalDeleteVariant;
