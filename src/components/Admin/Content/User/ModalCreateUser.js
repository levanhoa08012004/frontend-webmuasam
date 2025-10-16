import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "./ManageUser.scss";
import { toast } from "react-toastify";
import { postCreateNewUser } from "../../../../services/apiServices";
import { FcPlus } from "react-icons/fc";
import RoleSelect from "./RoleSelect";

function ModalCreateUser(props) {
  const { show, setShow } = props;

  const handleClose = () => {
    setShow(false);
    setEmail("");
    setPassword("");
    setUsername("");
    setRole(null);
    setAddress("");
    setGender("MALE");
    setImage("");
    setPreviewImage("");
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState(null);
  const [image, setImage] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("MALE");
  const [previewImage, setPreviewImage] = useState("");

  const handleUploadImage = (event) => {
    if (event.target && event.target.files && event.target.files[0]) {
      setPreviewImage(URL.createObjectURL(event.target.files[0]));
      setImage(event.target.files[0]);
    }
  };

  const handleRoleChange = (roleId) => {
    setRole(roleId);
  };

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubmitCreateUser = async () => {
    try {
      const isValidEmail = validateEmail(email);
      if (!isValidEmail) {
        toast.error("Invalid email format");
        return;
      }
      if (!password) {
        toast.error("Password is required");
        return;
      }

      let data = await postCreateNewUser(
        email,
        password,
        username,
        address,
        gender,
        role,
        image
      );

      if (data && data.statusCode === 201) {
        toast.success("Create user successfully!");
        handleClose();
        props.setCurrentPage(1);
        await props.fetchUsersWithPaginate(1);
      }
    } catch (error) {
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  return (
    <Modal
      backdrop="static"
      show={show}
      onHide={handleClose}
      size="lg"
      centered
      className="modal-add-user"
    >
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title className="fw-bold">➕ Add New User</Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ backgroundColor: "#f8f9fa" }}>
        <form className="row g-3">
          {/* Email */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control shadow-sm"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control shadow-sm"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Username */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control shadow-sm"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Address */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Address</label>
            <input
              type="text"
              className="form-control shadow-sm"
              placeholder="Enter address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Role */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Role</label>
            <RoleSelect value={role} onChange={handleRoleChange} />
          </div>

          {/* Gender */}
          <div className="col-md-6">
            <label className="form-label fw-semibold">Gender</label>
            <select
              className="form-select shadow-sm"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          {/* Upload Image */}
          <div className="col-12">
            <label
              className="form-label label-upload d-flex align-items-center gap-2 fw-semibold text-primary"
              htmlFor="labelUpload"
              style={{ cursor: "pointer" }}
            >
              <FcPlus size={20} />
              Upload Profile Image
            </label>
            <input
              type="file"
              hidden
              id="labelUpload"
              onChange={handleUploadImage}
            />
          </div>

          {/* Preview Image */}
          <div className="col-12 text-center img-preview border rounded p-2 bg-white shadow-sm">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Preview"
                style={{ maxHeight: "200px", objectFit: "contain" }}
              />
            ) : (
              <span className="text-muted">No image selected</span>
            )}
          </div>
        </form>
      </Modal.Body>
      <Modal.Footer className="bg-light">
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="success"
          className="px-4"
          onClick={handleSubmitCreateUser}
        >
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ModalCreateUser;
