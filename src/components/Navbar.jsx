import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { logoutUser } from "../services/authService";
import "../styles/Navbar.css";

const Navbar = ({ variant = "landing" }) => {

  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useAuth();

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate("/");
  };

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (variant === "landing") {
    return (
      <nav className="navbar">
        <Link to="/" className="navbar-logo">
          MediCare Hub
        </Link>

        <ul className="navbar-links">
          <li>
            <button type="button" onClick={() => scrollTo("home")}>
              Home
            </button>
          </li>
          <li>
            <button type="button" onClick={() => scrollTo("services")}>
              Services
            </button>
          </li>
          <li>
            <button type="button" onClick={() => scrollTo("about")}>
              About
            </button>
          </li>
          <li>
            <button type="button" onClick={() => scrollTo("contact")}>
              Contact
            </button>
          </li>
        </ul>

        <div className="navbar-actions">
          {currentUser ? (
            <>
              <Link
                to={currentUser.role === "admin" ? "/admin" : "/user"}
                className="btn btn-outline"
              >
                Dashboard
              </Link>
              <button type="button" className="btn btn-primary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar navbar-simple">
      <Link to="/" className="navbar-logo">
        MediCare Hub
      </Link>
      <div className="navbar-actions">
        {currentUser ? (
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
