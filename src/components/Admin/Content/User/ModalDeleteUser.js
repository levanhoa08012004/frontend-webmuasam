import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { deleteUser } from "../../../../services/apiServices";
import { toast } from "react-toastify";

function ModalDeleteUser(props) {
  const { show, setShow, dataDelete } = props;

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleConfirmDelete = async () => {
    let data = await deleteUser(dataDelete.id);
    if (data) {
      toast.success("delete user successfully!");
      // await props.fetchUsers(); // Refresh the user list
      props.setCurrentPage(1); // Reset to the first page
      await props.fetchUsersWithPaginate(1); // Refresh the user list with pagination
    } else {
      toast.error(data);
    }
    handleClose();
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete the User?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure to delete this use. email ={" "}
          <b>{dataDelete && dataDelete.email ? dataDelete.email : ""} </b>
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

export default ModalDeleteUser;
