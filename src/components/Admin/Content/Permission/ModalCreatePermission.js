import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { postCreateNewPermission } from "../../../../services/apiServices";


function ModalCreatePermission(props) {
  const { show, setShow } = props;

  const handleClose = () => {
    setShow(false);
    setName("");
  };

  const [name, setName] = useState("");
  const [apiPath, setApiPath] = useState("");
  const [method, setMethod] = useState("");
  const [module, setModule] = useState("");
  
  

    const handleSubmitCreatePermission = async () => {
  try {
    
    if (!name || !apiPath || !method || !module) {
      toast.error("name is required and apiPath, method, module are required fields");
      return;
    }

    
    let data = await postCreateNewPermission(name, apiPath, method, module);

    if (data && data.statusCode === 201) {
      toast.success("Create Permission successfully!");
      handleClose();
      props.setCurrentPage(1); // Reset to the first page
      await props.fetchPermissionWithPaginate(1); // Refresh the user list with pagination    } else {
    }
  } catch (error) {
    if (error.response && error.response.data && error.response.data.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Something went wrong!");
    }
    console.error("Error creating permission: ", error);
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
          <Modal.Title>Add new Permission</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input
                type="email"
                className="form-control"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">ApiPath</label>
              <input
                type="email"
                className="form-control"
                value={apiPath}
                onChange={(event) => setApiPath(event.target.value)}
              />
            </div><div className="col-md-6">
              <label className="form-label">Method</label>
              <input
                type="email"
                className="form-control"
                value={method}
                onChange={(event) => setMethod(event.target.value)}
              />
            </div><div className="col-md-6">
              <label className="form-label">Module</label>
              <input
                type="email"
                className="form-control"
                value={module}
                onChange={(event) => setModule(event.target.value)}
              />
            </div>
           
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSubmitCreatePermission()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalCreatePermission;
