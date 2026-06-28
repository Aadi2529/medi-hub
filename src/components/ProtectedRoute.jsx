import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const ProtectedRoute = ({
  children,
  allowedRole,
}) => {

  const { currentUser } = useAuth();


  // Not logged in

  if (!currentUser) {
    return <Navigate to="/login" />;
  }


  // Wrong role

  if (
    currentUser.role !== allowedRole
  ) {
    return <Navigate to="/" />;
  }


  return children;
};

export default ProtectedRoute;