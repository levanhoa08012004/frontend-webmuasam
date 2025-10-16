import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { deleteProduct } from "../../../../services/apiServices";

function DeleteProduct(props) {
  const { show, setShow, dataDelete } = props;

  const handleClose = () => setShow(false);

  const handleConfirmDelete = async () => {
    let data = await deleteProduct(dataDelete.id);
    if (data) {
      toast.success("delete product successfully!");
      props.setCurrentPage(1); // Reset to the first page
      await props.fetchProductsWithPaginate(1); // Refresh the user list with pagination
    } else {
      toast.error(data);
    }
    handleClose();
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete the Product?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure to delete this Product ={" "}
          <b>{dataDelete && dataDelete.name ? dataDelete.name : ""} </b>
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

export default DeleteProduct;
