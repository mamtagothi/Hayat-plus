// import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

// export default function ProtectedRoute({ children, role }) {
//   const { user } = useSelector((state) => state.auth);

//   if (!user) return <Navigate to="/" />;
//   if (role && user.role !== role) return <Navigate to="/" />;
//   return children;
// }


export default function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("accessToken");
  const role = localStorage.getItem("userRole");

  if (!token || role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};