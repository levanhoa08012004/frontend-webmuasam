import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import _ from "lodash";
import { putUpdatePermission } from "../../../../services/apiServices";

function ModalUpdatePermission(props) {
  const { show, setShow, dataUpdate } = props;

  const handleClose = () => {
    setShow(false);
    setName("");
    setApiPath("");
    setMethod("");
    setModule("");
    props.resetUpdateData();
  };

  const [name, setName] = useState("");
  const [apiPath, setApiPath] = useState("");
  const [method, setMethod] = useState("");
  const [module, setModule] = useState("");
  useEffect(() => {
    if (!_.isEmpty(dataUpdate)) {
      setName(dataUpdate.name);
      setApiPath(dataUpdate.apiPath);
      setMethod(dataUpdate.method);
      setModule(dataUpdate.module);
    }
  }, [dataUpdate]);



  const handleSubmitUpdatePermission= async () => {
    try {
      let data = await putUpdatePermission(dataUpdate.id, name, apiPath, method, module);

      if (data && data.statusCode === 200) {
        toast.success("Update Permission successfully!");
        handleClose();
        await props.fetchPermissionWithPaginate(props.currentPage); // Refresh the user list with pagination    } else {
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
          <Modal.Title>Update Permission</Modal.Title>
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
            <div className="col-md-8">
              <label className="form-label">ApiPath</label>
              <input
                type="email"
                className="form-control"
                value={apiPath}
                onChange={(event) => setApiPath(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Method</label>
              <input
                type="email"
                className="form-control"
                value={method}
                onChange={(event) => setMethod(event.target.value)}
              />
            </div>
            <div className="col-md-8">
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
          <Button variant="primary" onClick={() => handleSubmitUpdatePermission()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalUpdatePermission;
