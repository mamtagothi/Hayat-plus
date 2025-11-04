import { Routes, Route, useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/subadmin/slidebar";
import Header from "../../components/Header";
import OPD from "../../pages/sub admin/opd.jsx";
import Ipd from "../../pages/sub admin/ipd.jsx";
import OPDForm from "../super-admin/OPDForm";
import DashboardHome from "../../pages/sub admin/dashBoradHome.jsx"; // create this component separately (step 2)
import { useState } from "react";
import { useAuthVM } from "../../viewmodels/useAuthVM";
import Scalp from "../../pages/sub admin/scalp.jsx";
import Fc from "../../pages/sub admin/fc.jsx"
import Lab from "../../pages/sub admin/labs.jsx";

export default function SubAdminDashboard() {
  const { doctorId } = useParams();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { logout } = useAuthVM();
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userRole");
    logout();
    navigate("/");
  };

  return (
    <div className={`h-screen flex overflow-hidden bg-gray-100`}>
      {isSidebarOpen && (
        <div
          className={`fixed inset-0 z-40 bg-opacity-50 bg-transparent lg:hidden`}
          onClick={closeSidebar}
        />
      )}

      <div className={`fixed inset-y-0 left-0 z-50 w-64 transform transition duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar handleLogout={handleLogout} closeSidebar={closeSidebar} />
      </div>

      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title="Dashboard" toggleSidebar={toggleSidebar} className="print:hidden"/>
        <div className="flex-1 overflow-y-auto">
          {doctorId ? (
            <OPDForm doctorId={doctorId} />
          ) : (
            <Routes>
              <Route path="/" element={<DashboardHome isSidebarOpen={isSidebarOpen}/>} />
              <Route path="opd" element={<OPD />} />
              <Route path="ipd" element={<Ipd />} />
              <Route path="scalp" element={<Scalp />} />
              <Route path="fc" element={<Fc />} />
              <Route path="labs" element={<Lab />} />
            </Routes>
          )}
        </div>
      </div>
    </div>
  );
}
