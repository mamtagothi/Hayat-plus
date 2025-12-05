import { ВrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./views/Login";
import SuperAdminLayout from "./views/super-admin/Dashboard.jsx"; // better: use layout
import SubAdminLayout from "./views/sub-admin/Dashboard.jsx";
import LabLayout from "./views/labs/dashboard.jsx";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <ВrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/super-admin/*"
          element={
            <ProtectedRoute allowedRoles={["superadmin"]}>
              <SuperAdminLayout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sub-admin/*"
          element={
            <ProtectedRoute allowedRoles={["subadmin", "accountant"]}>
              <SubAdminLayout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lab/*"
          element={
            <ProtectedRoute allowedRoles={["lab"]}>
              <LabLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </ВrowserRouter>
  );
}

export default App;