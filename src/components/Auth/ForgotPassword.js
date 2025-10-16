import { useState } from "react";
import "./Login.scss";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { doLogin } from "../../redux/action/userAction";
import { ImSpinner10 } from "react-icons/im";
import {  forgotPassword } from "../../services/apiServices";
function ForgotPassword(props) {
  const [email, setEmail] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };
  const handleForgetPassword = async () => {
    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      toast.error("Invalid email format");
      return;
    }

    setIsLoading(true);
    let data = await forgotPassword(email);
    if (data && data.statusCode === 200) {
      console.log("Change successful:", data);
      dispatch(doLogin(data));
      toast.success("Change successfully!");
      setIsLoading(false);
      navigate("/login");
    } else {
      toast.error(data.error);
      setIsLoading(false);
    }
  };
  return (
    <div className="login-container">
      <div className="header">
        <button onClick={() => navigate("/login")}>Sign in</button>
        <button onClick={() => navigate("/register")}>Sign up</button>
      </div>
      <div className="title col-4 mx-auto">Forgot Password</div>
      <div className="welcome col-4 mx-auto">Welcome to Hoa Van's website</div>
      <div className="content-form col-4 mx-auto"></div>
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
        
        <div>
          <button
            className="btn-submit"
            onClick={() => handleForgetPassword()}
            disabled={isLoading}
          >
            {isLoading === true && <ImSpinner10 className="loader-icon" />}
            <span>Gửi</span>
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

export default ForgotPassword;
