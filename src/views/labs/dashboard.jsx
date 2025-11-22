import React, { useState, useMemo, useCallback } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useAuthVM } from "../../viewmodels/useAuthVM";
import Sidebar from "../../components/lab/sidebar.jsx";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";
import RecentAppointmentsTable from "../../components/RecentAppointmentsTable";
import NotificationsList from "../../components/NotificationsList";
import Lab from "../../pages/sub admin/labs.jsx";

export default function LabDashboard() {
  const { logout } = useAuthVM();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userRole");
    logout();
    navigate("/");
  }, [logout, navigate]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const stats = useMemo(
    () => [
      { label: "Total Patients", value: "1,245", change: "+12%", color: "bg-blue-500" },
      { label: "Appointments", value: "389", change: "+5%", color: "bg-green-500" },
      { label: "Doctors", value: "67", change: "+3%", color: "bg-purple-500" },
      { label: "Revenue", value: "$48,200", change: "+8%", color: "bg-yellow-500" },
    ],
    []
  );

  const recentAppointments = useMemo(
    () => [
      { id: 1, patient: "John Doe", doctor: "Dr. Sarah Lee", date: "2024-11-15", time: "10:00 AM", status: "Scheduled" },
      { id: 2, patient: "Emily Clark", doctor: "Dr. Raj Patel", date: "2024-11-15", time: "11:30 AM", status: "Confirmed" },
      { id: 3, patient: "Michael Johnson", doctor: "Dr. Anna Kim", date: "2024-11-16", time: "02:00 PM", status: "Pending" },
      { id: 4, patient: "Sophia Williams", doctor: "Dr. David Miller", date: "2024-11-16", time: "03:15 PM", status: "Completed" },
    ],
    []
  );

  const notifications = useMemo(
    () => [
      { id: 1, message: "New appointment request from John Doe", time: "5 mins ago" },
      { id: 2, message: "Payment of $250 received from Emily Clark", time: "1 hour ago" },
      { id: 3, message: "Dr. Sarah Lee has updated her schedule", time: "2 hours ago" },
      { id: 4, message: "System maintenance scheduled for tomorrow", time: "3 hours ago" },
    ],
    []
  );

  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-40 lg:hidden" onClick={closeSidebar} />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out 
        bg-white border-r shadow-md lg:translate-x-0 lg:static lg:z-auto 
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Sidebar handleLogout={handleLogout} closeSidebar={closeSidebar} />
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header toggleSidebar={toggleSidebar} />

        <div className="flex-1 overflow-y-auto">
          <Routes>
            <Route
              path="/dashboard"
              element={
                <main className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                      <StatCard key={i} stat={stat} />
                    ))}
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <RecentAppointmentsTable appointments={recentAppointments} />
                    <NotificationsList notifications={notifications} />
                  </div>
                </main>
              }
            />
            <Route path="labs" element={<Lab />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}