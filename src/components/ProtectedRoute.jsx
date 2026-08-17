import useAuth from "../context/AuthContext";
import Spinner from "../pages/Spinner";
import Unauthorized from "../pages/Unauthorized";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return <Spinner />;
  }

  if (!isAuthenticated || (allowedRoles && !allowedRoles.includes(user.role))) {
    return <Unauthorized />;
  }

  return children;
};

export default ProtectedRoute;
