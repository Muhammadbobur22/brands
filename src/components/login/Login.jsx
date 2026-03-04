import { useNavigate } from "react-router-dom";
import login from "../../assets/login.png"; 
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const Login = (e) => {
    e.preventDefault();
    navigate("/dashboard"); 
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img src={login} alt="" />
          
      </div>

      <div className="login-right">
        <h2 className="logo">Food <span>Dash.</span></h2>

        <h3>Login to your account!</h3>

        <div className="buttons">
          <button className="google">Login with Google</button>
          <button className="facebook">Login with Facebook</button>
        </div>

        <form onSubmit={Login}>
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" placeholder="Youraddress@email.com" />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>

          <button type="submit" className="login-btn">
            Login to Continue
          </button>
        </form>

        <p className="signup">
          Don't have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;