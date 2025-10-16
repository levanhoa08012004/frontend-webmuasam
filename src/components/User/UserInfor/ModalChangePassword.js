import {  useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { changePassWord } from "../../../services/apiServices";

function ModalChangePassword(props) {
  const { show, setShow } = props;

  const handleClose = () => {
    setNewPassword("");
    setOldPassword("");
    setShow(false);
  };

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");


 const changePassword = async () => {
    try {
      let res = await changePassWord(oldPassword,newPassword);
        toast.success(res);
        handleClose();
    } catch (error) {
      if (error.response) {
        toast.error(
          error.response.data.message ||
            error.response.data ||
            "Get Account failed"
        );
      } else {
        toast.error(error.message || "Something went wrong");
      }
      console.error("Get Account error:", error);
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
          <Modal.Title>Đổi mật khẩu</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Nhập mật khẩu cũ</label>
              <input
                type="text"
                className="form-control"
                value={oldPassword}
                onChange={(event) => setOldPassword(event.target.value)}
              />
            </div>
        

            <div className="col-md-6">
              <label className="form-label">Nhập mật khẩu mới</label>
              <input
                type="text"
                className="form-control"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
              />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => changePassword()}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalChangePassword;
