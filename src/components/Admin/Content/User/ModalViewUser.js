import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "./ManageUser.scss";
import _ from "lodash";
import RoleSelect from "./RoleSelect";

function ModalViewUser(props) {
  const { show, setShow ,dataView} = props;

  const handleClose = () => {
    setShow(false);
    setEmail("");
    setPassword("");
    setUsername("");
    setRole("");
    setAddress("");
    setGender("");
    // setImage("");
    setPreviewImage("");
    props.resetViewData();
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState(null);
  // const [image, setImage] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const handleRoleChange = (roleid) => {
    setRole(roleid);
  }

 

  useEffect(()=>{
    if(!_.isEmpty(dataView)){
        setEmail(dataView.email);
        setUsername(dataView.username);
        setPassword(dataView.password);
        setRole(dataView.role.id);
        setAddress(dataView.address);
        setGender(dataView.gender);

        if(dataView.image){
            const base64String = `data:image/jpeg;base64,${dataView.image}`;
            setPreviewImage(base64String);
     }
    }
  },[dataView]);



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
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                disabled
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                disabled
                value={username}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Address</label>
              <input
                type="text"
                className="form-control"
                disabled
                value={address}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Role</label>
            <RoleSelect disabled value={role} onChange={handleRoleChange}/>
           
              </div>
            <div className="col-md-6">
              <label className="form-label">Gender</label>
              <input
                type="text"
                className="form-control"
                disabled
                value={gender}
              />  
            </div>
            <div className="col-ma-12">
              <label className="form-label label-upload" htmlFor="labelUpload">
                 File Image
              </label>
              <input
                type="file"
                hidden
                id="labelUpload"
              />
            </div>
            <div className="col-md-12 img-preview">
              {previewImage ? (
                // eslint-disable-next-line jsx-a11y/alt-text
                <img src={previewImage} />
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
          
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default ModalViewUser;
