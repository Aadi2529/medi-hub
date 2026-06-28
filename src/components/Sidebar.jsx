import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { logoutUser } from "../services/authService";
import "../styles/Sidebar.css";

const Sidebar = ({ role }) => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useAuth();

  const adminLinks = [
    { to: "/admin/dashboard", label: "Dashboard", end: true },
    { to: "/admin/doctors", label: "Manage Doctors" },
    { to: "/admin/appointments", label: "Appointments" },
  ];

  const userLinks = [
    { to: "/user/home", label: "Home", end: true },
    { to: "/user/book", label: "Book Appointment" },
    { to: "/user/history", label: "History" },
    { to: "/user/profile", label: "Profile" },
  ];

  const links = role === "admin" ? adminLinks : userLinks;

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>MediCare Hub</h3>
        <p>Welcome, {currentUser?.name}</p>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
        
        <button type="button" className="sidebar-link sidebar-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
