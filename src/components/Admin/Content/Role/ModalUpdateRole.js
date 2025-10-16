import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import _ from "lodash";
import {
  getAllPermissions,
  putUpdateRole,
} from "../../../../services/apiServices";

function ModalUpdateRole(props) {
  const PAGE_LIMIT = 100;
  const { show, setShow, dataUpdate } = props;

  const handleClose = () => {
    setShow(false);
    setName("");
    setDescription("");
    setActive("");
    setSelectedPermissions([]);
    props.resetUpdateData();
  };

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [active, setActive] = useState(true);
  const [permissions, setPermissions] = useState([]);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  useEffect(() => {
    fetchAllPermission();
  }, []);
  const fetchAllPermission = async () => {
    try {
      const res = await getAllPermissions(0, PAGE_LIMIT);
      let raw = res.data.result;
      let data = _.chain(raw)
        .groupBy("module")
        .map((value, key) => ({ module: key, permission: value }))
        .value();
      setPermissions(data);
    } catch (error) {}
  };

  useEffect(() => {
    if (!_.isEmpty(dataUpdate)) {
      setName(dataUpdate.name);
      setDescription(dataUpdate.description);
      setActive(dataUpdate.active);
      setSelectedPermissions(dataUpdate.permissions);
    }
  }, [dataUpdate]);

  const handleSubmitUpdateRole = async () => {
    try {
      let data = await putUpdateRole(
        dataUpdate.id,
        name,
        description,
        active,
        selectedPermissions
      );

      if (data && data.statusCode === 200) {
        toast.success("Update user successfully!");
        handleClose();
        await props.fetchRoleWithPaginate(props.currentPage); // Refresh the user list with pagination    } else {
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
      console.error("Error creating Role: ", error);
    }
  };
  const handlePermissionChange = (perm) => {
  setSelectedPermissions((prev) => {
    const exists = prev.some((p) => p.id === perm.id);
    if (exists) {
      return prev.filter((p) => p.id !== perm.id);
    } else {
      return [...prev, perm];
    }
  });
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
          <Modal.Title>Update Role</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
            <div className="col-md-8">
              <label className="form-label">ID</label>
              <input
                type="email"
                className="form-control"
                value={dataUpdate.id}
                disabled
              />
            </div>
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
              <label className="form-label">Description</label>
              <input
                type="email"
                className="form-control"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Active</label>
              <select
                className="form-select"
                value={active?.toString() || ""} // convert boolean sang string
                onChange={(event) => setActive(event.target.value === "true")} // convert string về boolean
              >
                <option value="">-- Select active --</option>
                <option value="true">ON</option>
                <option value="false">OFF</option>
              </select>
            </div>
            
            <div className="update-product__categories-container">
              <div className="update-product__categories-grid">
                {permissions.map((group) => (
                  <div key={group.module}>
                    <h5>{group.module}</h5>
                    <div className="update-product__categories-grid">
                      {group.permission.map((perm) => (
                        <div
                          key={perm.id}
                          className="update-product__categories-item"
                        >
                          <input
                            type="checkbox"
                            id={`perm-${perm.id}`}
                            checked={selectedPermissions.some(
                              (p) => p.id === perm.id
                            )}
                            onChange={() =>
                              handlePermissionChange(perm)
                            }
                          />
                          <label htmlFor={`perm-${perm.id}`}>{perm.name}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSubmitUpdateRole()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalUpdateRole;
