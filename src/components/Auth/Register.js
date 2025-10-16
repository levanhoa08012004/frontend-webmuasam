import { useState } from "react";
import "./Register.scss";
import { useNavigate } from "react-router-dom";
import { postCreateNewUser } from "../../services/apiServices";
import { toast } from "react-toastify";
import { VscEye, VscEyeClosed } from "react-icons/vsc";


function Register(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [address,setAddress]= useState("");


  const [isShowPassword, setIsShowPassword] = useState(false);
  const navigate = useNavigate();
  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };
  const handleRegister = async () => {
    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      toast.error("Invalid email format");
      return;
    }
    if (!password) {
      toast.error("Password is required");
      return;
    }
    if (!username) {
      toast.error("Username is required");
    }

    let data = await postCreateNewUser(email, password,username,address);
    if (data && data.statusCode === 201) {
      toast.success("Register successfully!");
      navigate("/login");
    } else {
      toast.error(data.error);
    }
  };
  return (
    <div className="register-container">
      <div className="header">
        <span>Don't have an account yet?</span>
        <button onClick={()=>navigate("/login")}>Sign in</button>
      </div>
      <div className="title col-4 mx-auto">Hoa Van Register</div>
      <div className="welcome col-4 mx-auto">Welcome to Hoa Van's website</div>
      <div className="content-form col-4 mx-auto">
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="form-group pass-group">
          <label>Password</label>
          <input
            type={isShowPassword ? "text" : "password"}
            className="form-control"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {isShowPassword ? <span className="icons-eye" onClick={()=>setIsShowPassword(false)}>
            <VscEye/>
          </span> : <span className="icons-eye" onClick={()=>setIsShowPassword(true)}><VscEyeClosed/></span>}
        </div>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            className="form-control"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
          />
        </div>
        
        <div>
          <button className="btn-submit" onClick={() => handleRegister()}>
            Register
          </button>
        </div>
        <div className="text-center">
          <span
            className="back"
            onClick={() => {
              navigate("/");
            }}
          >
            {" "}
            &#60;&#60; Go to HomePage
          </span>
        </div>
      </div>
    </div>
  );
}

export default Register;
