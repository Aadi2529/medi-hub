import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import useAuth from "../../hooks/useAuth";
import { logoutUser } from "../../services/authService";
import "../../styles/Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useAuth();

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate("/");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Your Profile</h1>
            <p className="muted">View your account details</p>
          </div>
        </div>

        <div className="dashboard-panel">
          {!currentUser ? (
            <p className="muted">No profile data found.</p>
          ) : (
            <div className="profile-card">
              <div className="profile-avatar">
                {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="profile-details">
                <div className="profile-field">
                  <strong>Full Name</strong>
                  <span>{currentUser.name}</span>
                </div>
                <div className="profile-field">
                  <strong>Email Address</strong>
                  <span>{currentUser.email}</span>
                </div>
                <div className="profile-field">
                  <strong>Account Role</strong>
                  <span className="badge-role">{currentUser.role}</span>
                </div>
              </div>
              
              <button type="button" className="btn btn-danger profile-logout-btn" onClick={handleLogout}>
                Logout Account
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Profile;
