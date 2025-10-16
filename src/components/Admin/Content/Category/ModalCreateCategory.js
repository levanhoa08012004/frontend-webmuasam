import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { postCreateNewCategory } from "../../../../services/apiServices";


function ModalCreateCategory(props) {
  const { show, setShow } = props;

  const handleClose = () => {
    setShow(false);
    setName("");
  };

  const [name, setName] = useState("");
  
  

    const handleSubmitCreateCategory = async () => {
  try {
    
    if (!name) {
      toast.error("name is required");
      return;
    }

    
    let data = await postCreateNewCategory(name);

    if (data && data.statusCode === 201) {
      toast.success("Create Category successfully!");
      handleClose();
      props.setCurrentPage(1); // Reset to the first page
      await props.fetchCategoryWithPaginate(1); // Refresh the user list with pagination    } else {
    }
  } catch (error) {
    if (error.response && error.response.data && error.response.data.message) {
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
          <Modal.Title>Add new Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
            <div className="col-md-8">
              <label className="form-label">Name</label>
              <input
                type="email"
                className="form-control"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
           
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSubmitCreateCategory()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalCreateCategory;
