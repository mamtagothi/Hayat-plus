import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./views/Login";
import SuperAdminDashboard from "./views/super-admin/Dashboard";
import SubAdminDashboard from "./views/sub-admin/Dashboard";
import LabDashboard from "./views/labs/dashboard.jsx";

import { ProtectedRoute } from "./routes/ProtectedRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/super-admin/*"
          element={
            <ProtectedRoute allowedRoles={["superadmin"]}>
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sub-admin/dashboard/*"
          element={
            <ProtectedRoute allowedRoles={["subadmin", "accountant"]}>
              <SubAdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lab/dashboard/*"
          element={
            <ProtectedRoute allowedRoles={["lab"]}>
              <LabDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
