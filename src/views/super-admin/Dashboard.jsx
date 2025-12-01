// import { useState } from "react";
// import { useAuthVM } from '../../viewmodels/useAuthVM';
// import { useNavigate } from 'react-router-dom';
// export default function SuperAdminDashboard() {
//    const {
//     logout
//   } = useAuthVM();
//   const navigate = useNavigate();

//    const handleLogout = () => {
//     // 1. Clear localStorage
//     localStorage.removeItem("accessToken");
//     localStorage.removeItem("userRole");

//     // 2. Dispatch logout action
//     logout();

//     // 3. Navigate to home
//     navigate("/");
//   };
//     const [activeTab, setActiveTab] = useState("dashboard");

//   // Mock data for dashboard analytics
//   const stats = [
//     { label: "Total Patients", value: "1,245", change: "+12%", color: "bg-blue-500" },
//     { label: "Appointments", value: "389", change: "+5%", color: "bg-green-500" },
//     { label: "Doctors", value: "67", change: "+3%", color: "bg-purple-500" },
//     { label: "Revenue", value: "$48,200", change: "+8%", color: "bg-yellow-500" },
//   ];

//   // Mock recent appointments
//   const recentAppointments = [
//     { id: 1, patient: "John Doe", doctor: "Dr. Sarah Lee", date: "2024-11-15", time: "10:00 AM", status: "Scheduled" },
//     { id: 2, patient: "Emily Clark", doctor: "Dr. Raj Patel", date: "2024-11-15", time: "11:30 AM", status: "Confirmed" },
//     { id: 3, patient: "Michael Johnson", doctor: "Dr. Anna Kim", date: "2024-11-16", time: "02:00 PM", status: "Pending" },
//     { id: 4, patient: "Sophia Williams", doctor: "Dr. David Miller", date: "2024-11-16", time: "03:15 PM", status: "Completed" },
//   ];

//   // Mock notifications
//   const notifications = [
//     { id: 1, message: "New appointment request from John Doe", time: "5 mins ago" },
//     { id: 2, message: "Payment of $250 received from Emily Clark", time: "1 hour ago" },
//     { id: 3, message: "Dr. Sarah Lee has updated her schedule", time: "2 hours ago" },
//     { id: 4, message: "System maintenance scheduled for tomorrow", time: "3 hours ago" },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="flex h-screen">
//         <aside className="w-64 bg-white shadow-md hidden md:block">
//           <div className="p-6 text-2xl font-bold text-indigo-600">HayatPlus</div>
//           <nav className="mt-6">
//             <button
//               onClick={() => setActiveTab("dashboard")}
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "dashboard" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Dashboard
//             </button>
//             <button
//               onClick={() => setActiveTab("patients")}
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "patients" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Patients
//             </button>
//             <button
//               onClick={() => setActiveTab("appointments")}
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "appointments" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Appointments
//             </button>
//             <button
//               onClick={() => setActiveTab("doctors")}
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "doctors" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Doctors
//             </button>
//             <button
//               onClick={() => setActiveTab("staff")}
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "staff" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Staff
//             </button>
//             <button
//               onClick={() => setActiveTab("billing")}
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "billing" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Billing
//             </button>
//             <button
//               onClick={() => setActiveTab("notifications")}
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "notifications" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Notifications
//             </button>
//             <button
//               onClick={handleLogout }
//               className={`block w-full text-left px-6 py-3 rounded-lg mb-2 transition-colors ${
//                 activeTab === "logout" ? "bg-indigo-100 text-indigo-700" : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Logout
//             </button>
//           </nav>
//         </aside>

//         {/* Main content */}
//         <div className="flex-1 overflow-auto">
//           {/* Header */}
//           <header className="bg-white shadow-sm p-4 flex justify-between items-center">
//             <h1 className="text-xl font-semibold text-gray-800">
//               {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
//             </h1>
//             <div className="flex items-center space-x-4">
//               <button className="relative">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-6 w-6 text-gray-600"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
//                   />
//                 </svg>
//                 <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
//               </button>
//               <img
//                 src="https://placehold.co/40x40 "
//                 alt="User Avatar"
//                 className="h-10 w-10 rounded-full"
//               />
//             </div>
//           </header>

//           {/* Dashboard View */}
//           {activeTab === "dashboard" && (
//             <main className="p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
//                 {stats.map((stat, index) => (
//                   <div key={index} className="bg-white rounded-lg shadow p-6 py-10">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <p className="text-xl text-gray-600">{stat.label}</p>
//                         <h2 className="text-2xl font-bold mt-1">{stat.value}</h2>
//                       </div>
//                       <span className={`h-10 w-10 rounded-full ${stat.color} flex items-center justify-center`}>
//                         <span className="text-white font-semibold">{stat.change}</span>
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                 <div className="bg-white rounded-lg shadow p-6 col-span-2">
//                   <h3 className="text-lg font-semibold mb-4">Recent Appointments</h3>
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead>
//                         <tr className="text-left border-b">
//                           <th className="pb-2">Patient</th>
//                           <th className="pb-2">Doctor</th>
//                           <th className="pb-2">Date</th>
//                           <th className="pb-2">Time</th>
//                           <th className="pb-2">Status</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {recentAppointments.map((appointment) => (
//                           <tr key={appointment.id} className="border-b">
//                             <td className="py-3">{appointment.patient}</td>
//                             <td>{appointment.doctor}</td>
//                             <td>{appointment.date}</td>
//                             <td>{appointment.time}</td>
//                             <td>
//                               <span
//                                 className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
//                                   appointment.status === "Completed"
//                                     ? "bg-green-100 text-green-800"
//                                     : appointment.status === "Scheduled"
//                                     ? "bg-blue-100 text-blue-800"
//                                     : appointment.status === "Confirmed"
//                                     ? "bg-purple-100 text-purple-800"
//                                     : "bg-yellow-100 text-yellow-800"
//                                 }`}
//                               >
//                                 {appointment.status}
//                               </span>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>

//                 <div className="bg-white rounded-lg shadow p-6">
//                   <h3 className="text-lg font-semibold mb-4">Notifications</h3>
//                   <ul className="space-y-4">
//                     {notifications.map((notification) => (
//                       <li key={notification.id} className="flex items-start">
//                         <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="h-4 w-4 text-indigo-600"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={2}
//                               d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
//                             />
//                           </svg>
//                         </div>
//                         <div>
//                           <p className="text-sm">{notification.message}</p>
//                           <span className="text-xs text-gray-500">{notification.time}</span>
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </main>
//           )}

//           {/* Other views can be implemented similarly with more detail based on requirements */}
//           {["patients", "appointments", "doctors", "staff", "billing"].includes(activeTab) && (
//             <main className="p-6">
//               <div className="bg-white rounded-lg shadow p-6">
//                 <h3 className="text-lg font-semibold mb-4 capitalize">{activeTab} Management</h3>
//                 <p className="text-gray-600">This section will display the {activeTab} management interface.</p>
//               </div>
//             </main>
//           )}

//           {activeTab === "notifications" && (
//             <main className="p-6">
//               <div className="bg-white rounded-lg shadow p-6">
//                 <h3 className="text-lg font-semibold mb-4">All Notifications</h3>
//                 <ul className="space-y-4">
//                   {notifications.map((notification) => (
//                     <li key={notification.id} className="flex items-start">
//                       <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="h-4 w-4 text-indigo-600"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
//                           />
//                         </svg>
//                       </div>
//                       <div>
//                         <p className="text-sm">{notification.message}</p>
//                         <span className="text-xs text-gray-500">{notification.time}</span>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </main>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// import React from "react";

// import { useState, useMemo, useCallback } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { useAuthVM } from "../../viewmodels/useAuthVM";
// import Sidebar from "../../components/Sidebar";
// import Header from "../../components/Header";
// import StatCard from "../../components/StatCard";
// import RecentAppointmentsTable from "../../components/RecentAppointmentsTable";
// import NotificationsList from "../../components/NotificationsList";
// import DoctorsList from "./DoctorsList";
// import StaffList from "./StaffList";
// import ServicesList from "./ServicesList";
// import OPDForm from "./OPDForm";
// import Opd from "../../pages/sub admin/opd.jsx";
// import Ipd from "../../pages/sub admin/ipd.jsx";
// import Bed from "./Bed.jsx";
// import Patient from "./patients.jsx";

// export default function SuperAdminDashboard() {
//   const { doctorId } = useParams();
//   const { logout } = useAuthVM();
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState("dashboard");

//   const handleLogout = useCallback(() => {
//     localStorage.removeItem("accessToken");
//     localStorage.removeItem("userRole");
//     logout();
//     navigate("/");
//   }, [logout, navigate]);

//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
//   const closeSidebar = () => setIsSidebarOpen(false);

//   const stats = useMemo(
//     () => [
//       {
//         label: "Total Patients",
//         value: "1,245",
//         change: "+12%",
//         color: "bg-blue-500",
//       },
//       {
//         label: "Appointments",
//         value: "389",
//         change: "+5%",
//         color: "bg-green-500",
//       },
//       { label: "Doctors", value: "67", change: "+3%", color: "bg-purple-500" },
//       {
//         label: "Revenue",
//         value: "$48,200",
//         change: "+8%",
//         color: "bg-yellow-500",
//       },
//     ],
//     []
//   );

//   const recentAppointments = useMemo(
//     () => [
//       {
//         id: 1,
//         patient: "John Doe",
//         doctor: "Dr. Sarah Lee",
//         date: "2024-11-15",
//         time: "10:00 AM",
//         status: "Scheduled",
//       },
//       {
//         id: 2,
//         patient: "Emily Clark",
//         doctor: "Dr. Raj Patel",
//         date: "2024-11-15",
//         time: "11:30 AM",
//         status: "Confirmed",
//       },
//       {
//         id: 3,
//         patient: "Michael Johnson",
//         doctor: "Dr. Anna Kim",
//         date: "2024-11-16",
//         time: "02:00 PM",
//         status: "Pending",
//       },
//       {
//         id: 4,
//         patient: "Sophia Williams",
//         doctor: "Dr. David Miller",
//         date: "2024-11-16",
//         time: "03:15 PM",
//         status: "Completed",
//       },
//     ],
//     []
//   );

//   const notifications = useMemo(
//     () => [
//       {
//         id: 1,
//         message: "New appointment request from John Doe",
//         time: "5 mins ago",
//       },
//       {
//         id: 2,
//         message: "Payment of $250 received from Emily Clark",
//         time: "1 hour ago",
//       },
//       {
//         id: 3,
//         message: "Dr. Sarah Lee has updated her schedule",
//         time: "2 hours ago",
//       },
//       {
//         id: 4,
//         message: "System maintenance scheduled for tomorrow",
//         time: "3 hours ago",
//       },
//     ],
//     []
//   );

//   return (
//     <div className="h-screen flex overflow-hidden bg-gray-100">
//       {/* Overlay for mobile */}
//       {isSidebarOpen && (
//         <div
//           className="fixed inset-0 z-40 bg-black bg-opacity-40 lg:hidden"
//           onClick={closeSidebar}
//         />
//       )}

//       {/* Sidebar */}
//       <div
//         className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out 
//         bg-white border-r shadow-md lg:translate-x-0 lg:static lg:z-auto 
//         ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <Sidebar
//           activeTab={activeTab}
//           setActiveTab={setActiveTab}
//           handleLogout={handleLogout}
//           closeSidebar={closeSidebar}
//         />
//       </div>

//       {/* Main Content */}
//       <div className="flex flex-col flex-1 overflow-hidden">
//         <Header toggleSidebar={toggleSidebar} />

//         <div className="flex-1 overflow-y-auto">
//           {doctorId ? (
//             <OPDForm doctorId={doctorId} />
//           ) : (
//             <>
//               {activeTab === "dashboard" && (
//                 <main className="p-6 space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                     {stats.map((stat, i) => (
//                       <StatCard key={i} stat={stat} />
//                     ))}
//                   </div>
//                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                     <RecentAppointmentsTable
//                       appointments={recentAppointments}
//                     />
//                     <NotificationsList notifications={notifications} />
//                   </div>
//                 </main>
//               )}

//               {activeTab === "doctors" && (
//                 <main className="p-6">
//                   <DoctorsList />
//                 </main>
//               )}

//               {activeTab === "staff" && (
//                 <main className="p-6">
//                   <StaffList />
//                 </main>
//               )}

//               {activeTab === "services" && (
//                 <main className="p-6">
//                   <ServicesList />
//                 </main>
//               )}

//               {activeTab === "OPD" && (
//                 <main className="p-6">
//                   <Opd />
//                 </main>
//               )}

//               {activeTab === "IPD" && (
//                 <main className="p-6">
//                   <Ipd />
//                 </main>
//               )}

//               {activeTab === "Bed" && (
//                 <main className="p-6">
//                   <Bed />
//                 </main>
//               )}
//               {activeTab === "patients" && (
//                 <main className="p-6">
//                   <Patient />
//                 </main>
//               )}
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useMemo, useCallback } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import { useAuthVM } from "../../viewmodels/useAuthVM";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";
import RecentAppointmentsTable from "../../components/RecentAppointmentsTable";
import NotificationsList from "../../components/NotificationsList";
import DoctorsList from "./DoctorsList";
import StaffList from "./StaffList";
import ServicesList from "./ServicesList";
import OPDForm from "./OPDForm";
import Opd from "../../pages/sub admin/opd.jsx";
import Ipd from "../../pages/sub admin/ipd.jsx";
import Bed from "./Bed.jsx";
import Patient from "./patients.jsx";
import Report from "./report.jsx";
import Scalp from "../../pages/sub admin/scalp.jsx";
import Fc from "../../pages/sub admin/fc.jsx";
import Lab from "../../pages/sub admin/labs.jsx";
import Dc from "../../pages/sub admin/dc.jsx";
import  Medicine from "../../pages/sub admin/medicine.jsx";
import AllTransaction from "../../components/subadmin/transaction/allTransaction.jsx";
import Ad from "../../pages/sub admin/ad.jsx";
import Suggestion from "../../pages/sub admin/suggestions.jsx";
import Complaint from "../../components/superadmin/suggestion/complaint/complaint.jsx";
import Certificate from "../../pages/sub admin/certificates.jsx";

export default function SuperAdminDashboard() {
  const { doctorId } = useParams();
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
              path="dashboard"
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
            <Route path="doctors" element={<DoctorsList />} />
            <Route path="staff" element={<StaffList />} />
            <Route path="services" element={<ServicesList />} />
            <Route path="opd" element={<Opd />} />
            <Route path="ipd" element={<Ipd />} />
            <Route path="beds" element={<Bed />} />
            <Route path="patients" element={<Patient />} />
            <Route path="scalp" element={<Scalp />} />
            <Route path="fc" element={<Fc />} />
            <Route path="dc" element={<Dc />} />
            <Route path="lab" element={<Lab />} />
            <Route path="ad" element={<Ad />} />
            <Route path="medicine" element={<Medicine />} />
            <Route path="allTransaction" element={<AllTransaction />} />
            <Route path="opd-form/:doctorId" element={<OPDForm />} />
            <Route path="report" element={<Report />} />
            <Route path="suggestions" element={<Suggestion />} />
            <Route path="complaint" element={<Complaint />} />
            <Route path="certificate" element={<Certificate />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
