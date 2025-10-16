import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "./ManageUser.scss";
import { FcPlus } from "react-icons/fc";
import { toast } from "react-toastify";
import { putUpdateUser } from "../../../../services/apiServices";
import _ from "lodash";
import RoleSelect from "./RoleSelect";

function ModalUpdateUser(props) {
  const { show, setShow, dataUpdate } = props;

  const handleClose = () => {
    setShow(false);
    setEmail("");
    setPassword("");
    setUsername("");
    setRole("");
    setAddress("");
    setGender("");
    setImage("");
    setPreviewImage("");
    props.resetUpdateData();
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState(null);
  const [image, setImage] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");

  function base64ToFile(base64String, filename) {
    const arr = base64String.split(",");
    const mime = arr[0].match(/:(.*?);/)[1]; // ví dụ: image/jpeg
    const bstr = atob(arr[1]); // giải mã base64 sang binary string
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  }
  useEffect(() => {
    if (!_.isEmpty(dataUpdate)) {
      setEmail(dataUpdate.email);
      setUsername(dataUpdate.username);
      setPassword(dataUpdate.password);
      setRole(dataUpdate.role.id);
      setAddress(dataUpdate.address);
      setGender(dataUpdate.gender);

      if (dataUpdate.image) {
        const base64String = `data:image/jpeg;base64,${dataUpdate.image}`;

        // Hiển thị ảnh preview
        setPreviewImage(base64String);

        // Convert base64 → File
        const fileFromBase64 = base64ToFile(base64String, "user-image.jpg");
        setImage(fileFromBase64);
      }
    }
  }, [dataUpdate]);
  const handleRoleChange = (roleid) => {
    setRole(roleid);
  };

  const handleUploadImage = (event) => {
    if (event.target && event.target.files && event.target.files[0]) {
      setPreviewImage(URL.createObjectURL(event.target.files[0]));
      setImage(event.target.files[0]);
    } else {
      //setPreviewImage("");
    }
  };

  const handleSubmitUpdateUser = async () => {
    try {
      let data = await putUpdateUser(
        dataUpdate.id,
        username,
        role,
        image,
        address,
        gender
      );

      if (data && data.statusCode === 200) {
        toast.success("Update user successfully!");
        handleClose();
        await props.fetchUsersWithPaginate(props.currentPage); // Refresh the user list with pagination    } else {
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
          <Modal.Title>Update user</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                disabled
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                disabled
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Address</label>
              <input
                type="text"
                className="form-control"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Role</label>
              <RoleSelect value={role} onChange={handleRoleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Gender</label>
              <select
                className="form-select"
                value={gender || ""} // nếu null thì set rỗng
                onChange={(event) => setGender(event.target.value)}
              >
                <option value="">-- Select gender --</option>{" "}
                {/* placeholder */}
                <option value="MALE">MALE</option>
                <option value="FEMALE">FEMALE</option>
                <option value="OTHER">OTHER</option>
              </select>
            </div>
            <div className="col-ma-12">
              <label className="form-label label-upload" htmlFor="labelUpload">
                <FcPlus />
                Upload File Image
              </label>
              <input
                type="file"
                hidden
                id="labelUpload"
                onChange={(event) => handleUploadImage(event)}
              />
            </div>
            <div className="col-md-12 img-preview">
              {previewImage ? (
                <img src={previewImage} alt={"anh"}/>
              ) : (
                <span>Preview Image</span>
              )}
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSubmitUpdateUser()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalUpdateUser;
