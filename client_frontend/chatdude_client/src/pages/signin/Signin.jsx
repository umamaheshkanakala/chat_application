import { useState } from "react";
import "./Signin.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Signin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post("http://localhost:4528/api/users/signin", {
    email: form.email,
    password: form.password,
  })
  .then((res) => {
    //navigate to home page
    if(res.data.ok){
      console.log(res.data);
      localStorage.setItem("token",res.data.results);
     navigate("/home");
    }
    else{
      toast("user not found", {})
      // alert("invalid user");
    }
  })
  .catch((error) => {
    console.log(error);
  });
    console.log("Login Data:", form);
  };

  const handleCreateAccount = () => {
    console.log("Create Account Clicked");
    navigate("/signup");
  };

  return (
    <div className="signin-container">
      <div className="signin-card">
        <h2>Sign In</h2>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>

          <button
            type="button"
            className="create-btn"
            onClick={handleCreateAccount}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signin;