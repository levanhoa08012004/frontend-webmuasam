import { useState } from "react";
import "./Login.scss";
import { useNavigate } from "react-router-dom";
import { getCart, postLogin } from "../../services/apiServices";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { doLogin } from "../../redux/action/userAction";
import { ImSpinner10 } from "react-icons/im";
import { clearCart } from "../../redux/action/cartAction";
function Login(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
  const handleLogin = async () => {
    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      toast.error("Invalid email format");
      return;
    }
    if (!password) {
      toast.error("Password is required");
      return;
    }
    setIsLoading(true);
    try{
    let data = await postLogin(email, password);
    if (data && data.statusCode === 200) {
      console.log("Login successful:", data);
      dispatch(doLogin(data));
      toast.success("Login successfully!");
      setIsLoading(false);
      console.log(data.data.user.role.name);
      if (data.data.user.role.name === "USER") {
        navigate("/");
      }else{
      navigate("/admins");
      }

    } else {
      toast.error(data.error.message);
      setIsLoading(false);
    }
    dispatch(clearCart());
    let cart = await getCart();
    if (cart && cart.statusCode === 200) {
      dispatch({ type: "FETCH_CART_SUCCESS", payload: cart.data });
    } else {
      toast.error(cart.error.message);
    }
  }catch(error){
    if (error.response) {
      // Backend trả về lỗi như 401, 400
      toast.error(error.response.data.error || error.response.data || "Login failed");
    } else {
      toast.error(error.message || "Something went wrong");
    }
    console.error("Login error:", error);
  } finally {
    setIsLoading(false);
  
  }
  };
  return (
    <div className="login-container">
      <div className="header">
        <span>Don't have an account yet?</span>
        <button onClick={() => navigate("/register")}>Sign up</button>
      </div>
      <div className="title col-4 mx-auto">Hoa Van Login</div>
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
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <span
          className="forgot-password"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot password?
        </span>
        <div>
          <button
            className="btn-submit"
            onClick={() => handleLogin()}
            disabled={isLoading}
          >
            {isLoading === true && <ImSpinner10 className="loader-icon" />}
            <span>Login</span>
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

export default Login;
