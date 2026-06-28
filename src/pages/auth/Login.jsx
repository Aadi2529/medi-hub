import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import useAuth from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import "../../styles/Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const user = loginUser(formData.email, formData.password);

    if (user) {
      setCurrentUser(user);
      navigate(user.role === "admin" ? "/admin" : "/user");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <>
      <Navbar variant="simple" />
      <div className="auth-page">
        <div className="auth-card">
          <h2>Login to MediCare Hub</h2>
          <p className="muted">Access your patient or admin dashboard</p>

          {error && <p className="error-text">{error}</p>}

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Login
            </button>
          </form>

          <p className="muted auth-footer">
            Don&apos;t have an account? <Link to="/register">Register here</Link>
          </p>

          {/* <div className="demo-credentials">
            <p><strong>Admin Demo:</strong> admin@gmail.com / 123456</p>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Login;
