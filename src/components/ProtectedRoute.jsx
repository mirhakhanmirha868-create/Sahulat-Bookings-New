
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated } = useAuth();

  // Check karo user login hai ya nahi
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check karo user ka role allowed hai ya nahi
  if (!allowedRoles.includes(user.role)) {
    const dashboardPaths = {
      customer: '/customer-dashboard',
      provider: '/provider-dashboard',
      admin: '/admin-dashboard',
    };

    // Wrong dashboard access karne par apne dashboard par bhejo
    return (
      <Navigate
        to={dashboardPaths[user.role] || '/login'}
        replace
      />
    );
  }

  // Role allowed hai to requested page open karo
  return <Outlet />;
}

export default ProtectedRoute;
