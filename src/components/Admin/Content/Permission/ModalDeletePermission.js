import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { deletePermission } from "../../../../services/apiServices";

function ModalDeletePermission(props) {
  const { show, setShow, dataDelete } = props;

  const handleClose = () => setShow(false);

  const handleConfirmDelete = async () => {
    let data = await deletePermission(dataDelete.id);
    if (data) {
      toast.success("delete Permission successfully!");
      props.setCurrentPage(1); // Reset to the first page
      await props.fetchPermissionWithPaginate(1); // Refresh the user list with pagination
    } else {
      toast.error(data);
    }
    handleClose();
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete the Permission?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure to delete this name ={" "}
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

export default ModalDeletePermission;
