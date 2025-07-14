import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./views/Login";
import SuperAdminDashboard from "./views/super-admin/Dashboard";
import SubAdminDashboard from "./views/sub-admin/Dashboard";
import DoctorsList from "./views/super-admin/DoctorsList";

import ProtectedRoute from "./routes/ProtectedRoute";
import StaffList from "./views/super-admin/StaffList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/super-admin/dashboard" element={
          <ProtectedRoute allowedRole="superadmin">
            <SuperAdminDashboard />
            {/* <DoctorsList /> */}
            {/* <StaffList /> */}
          </ProtectedRoute>
        } />
        
      <Route path="/super-admin/dashboard/doctorId/:doctorId" element={
          <ProtectedRoute allowedRole="superadmin">
             <SuperAdminDashboard />
          </ProtectedRoute>
        } />
<Route path="/sub-admin/dashboard/*" element={
  <ProtectedRoute allowedRole="staff">
    <SubAdminDashboard />
  </ProtectedRoute>
} />

        {/* <Route path="/sub-admin/dashboard" element={
          <ProtectedRoute allowedRole="staff">
            <SubAdminDashboard />
          </ProtectedRoute>
        } /> */}

      </Routes>
    </BrowserRouter>
  );
}

export default App;
