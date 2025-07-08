import React from 'react';
  
import { useState, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuthVM } from "../../viewmodels/useAuthVM";
import Sidebar from "../../components/subadmin/slidebar";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";
import RecentAppointmentsTable from "../../components/RecentAppointmentsTable";
import NotificationsList from "../../components/NotificationsList";
import OPD from './opd.jsx';
import StaffList from '../super-admin/StaffList';
import ServicesList from '../super-admin/ServicesList';
import OPDForm from '../super-admin/OPDForm';

export default function SubAdminDashboard () {
   const { doctorId } = useParams();
  const { logout } = useAuthVM();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Home");

  const handleLogout = useCallback(() => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userRole");
    logout();
    navigate("/");
  }, [logout, navigate]);

  const stats = useMemo(() => [
    { label: "Total Patients", value: "1,245", change: "+12%", color: "bg-blue-500" },
    { label: "Appointments", value: "389", change: "+5%", color: "bg-green-500" },
    { label: "Doctors", value: "67", change: "+3%", color: "bg-purple-500" },
    { label: "Revenue", value: "$48,200", change: "+8%", color: "bg-yellow-500" },
  ], []);

  const recentAppointments = useMemo(() => [
    { id: 1, patient: "John Doe", doctor: "Dr. Sarah Lee", date: "2024-11-15", time: "10:00 AM", status: "Scheduled" },
    { id: 2, patient: "Emily Clark", doctor: "Dr. Raj Patel", date: "2024-11-15", time: "11:30 AM", status: "Confirmed" },
    { id: 3, patient: "Michael Johnson", doctor: "Dr. Anna Kim", date: "2024-11-16", time: "02:00 PM", status: "Pending" },
    { id: 4, patient: "Sophia Williams", doctor: "Dr. David Miller", date: "2024-11-16", time: "03:15 PM", status: "Completed" },
  ], []);

  const notifications = useMemo(() => [
    { id: 1, message: "New appointment request from John Doe", time: "5 mins ago" },
    { id: 2, message: "Payment of $250 received from Emily Clark", time: "1 hour ago" },
    { id: 3, message: "Dr. Sarah Lee has updated her schedule", time: "2 hours ago" },
    { id: 4, message: "System maintenance scheduled for tomorrow", time: "3 hours ago" },
  ], []);

  return (
    // <div className="min-h-screen bg-gray-100 flex">
    //   <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} handleLogout={handleLogout} />
    //   <div className="flex-1 overflow-auto">
    //     <Header title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} />
    //        {doctorId ? (<OPDForm doctorId={doctorId} />) : <>
    //     {activeTab === "Home" && (
    //       <main className="p-6">
    //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
    //           {stats.map((stat, i) => <StatCard key={i} stat={stat} />)}
    //         </div>
    //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    //           <RecentAppointmentsTable appointments={recentAppointments} />
    //           <NotificationsList notifications={notifications} />
    //         </div>
    //       </main>
    //     )}
    //      {activeTab === "OPD" && (
    //       <main className="p-6">
          
    //       <OPD />
           
    //       </main>
    //     )}
    //      {activeTab === "staff" && (
    //       <main className="p-6">
          
    //           <StaffList/>
           
    //       </main>
    //     )}
    //     {activeTab === "services" && (
    //       <main className="p-6">
          
    //           <ServicesList/>
           
    //       </main>
    //     )}
    //     </>}
     
    //   </div>
    // </div>

      <div className="h-screen flex overflow-hidden bg-gray-100">
    {/* Sidebar: fixed height, no scroll */}
    <Sidebar
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      handleLogout={handleLogout}
    />

    {/* Main content wrapper */}
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header: fixed on top */}
      <Header
        title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
      />

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto">
        {doctorId ? (
          <OPDForm doctorId={doctorId} />
        ) : (
          <>
            {activeTab === "Home" && (
              <main className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  {stats.map((stat, i) => (
                    <StatCard key={i} stat={stat} />
                  ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <RecentAppointmentsTable appointments={recentAppointments} />
                  <NotificationsList notifications={notifications} />
                </div>
              </main>
            )}
            {activeTab === "OPD" && (
              <main className="p-6">
                <OPD />
              </main>
            )}
            {activeTab === "staff" && (
              <main className="p-6">
                <StaffList />
              </main>
            )}
            {activeTab === "services" && (
              <main className="p-6">
                <ServicesList />
              </main>
            )}
          </>
        )}
      </div>
    </div>
  </div>



  );
}
