// // src/features/doctors/views/DoctorsList.jsx
// import React from 'react';
// import { useDoctorsViewModel } from '../../viewmodels/useDoctorsViewModel';

// const DoctorsList = () => {
//   const { 
//     doctors, 
//     status, 
//     error, 
//     formData, 
//     isEditing,
//     handleInputChange, 
//     handleSubmit, 
//     handleEdit, 
//     handleDelete, 
//     clearForm 
//   } = useDoctorsViewModel();

//   if (status === 'loading') {
//     return <div className="loading">Loading doctors...</div>;
//   }

//   if (status === 'failed') {
//     return <div className="error">Error: {error}</div>;
//   }

//   return (
//     <div className="doctors-container">
//       <h1>Doctors Management</h1>
      
//       {/* Doctor Form */}
//       <div className="doctor-form-container">
//         <h2>{isEditing ? 'Edit Doctor' : 'Add New Doctor'}</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="name">Name</label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={formData.name}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
          
//           <div className="form-group">
//             <label htmlFor="specialty">Specialty</label>
//             <input
//               type="text"
//               id="specialty"
//               name="specialty"
//               value={formData.specialty}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
          
//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
          
//           <div className="form-group">
//             <label htmlFor="phone">Phone</label>
//             <input
//               type="tel"
//               id="phone"
//               name="phone"
//               value={formData.phone}
//               onChange={handleInputChange}
//               required
//             />
//           </div>
          
//           <div className="form-buttons">
//             <button type="submit" className="btn-submit">
//               {isEditing ? 'Update Doctor' : 'Add Doctor'}
//             </button>
//             {isEditing && (
//               <button 
//                 type="button" 
//                 className="btn-cancel" 
//                 onClick={clearForm}
//               >
//                 Cancel
//               </button>
//             )}
//           </div>
//         </form>
//       </div>
      
//       {/* Doctors List Table */}
//       <div className="doctors-list">
//         <h2>Doctors List</h2>
//         {!Array.isArray(doctors) || doctors.length === 0 ? (
//           <p>No doctors found.</p>
//         ) : (
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Specialty</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {doctors.map(doctor => (
//                 <tr key={doctor.id}>
//                   <td>{doctor.name}</td>
//                   <td>{doctor.specialty}</td>
//                   <td>{doctor.email}</td>
//                   <td>{doctor.phone}</td>
//                   <td>
//                     <button 
//                       className="btn-edit" 
//                       onClick={() => handleEdit(doctor)}
//                     >
//                       Edit
//                     </button>
//                     <button 
//                       className="btn-delete" 
//                       onClick={() => handleDelete(doctor.id)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DoctorsList;


import { useState } from "react";
import { useNavigate } from 'react-router-dom';

export default function DoctorsList() {
  const navigate = useNavigate();

  // Mock data for demonstration
  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Sarah Lee", specialty: "Cardiology", email: "sarah.lee@example.com", phone: "+1 (555) 123-4567", doj: "2023-01-10" },
    { id: 2, name: "Dr. Raj Patel", specialty: "Neurology", email: "raj.patel@example.com", phone: "+1 (555) 234-5678", doj: "2023-03-15" },
    { id: 3, name: "Dr. Anna Kim", specialty: "Pediatrics", email: "anna.kim@example.com", phone: "+1 (555) 345-6789", doj: "2023-05-21" },
    { id: 4, name: "Dr. David Miller", specialty: "Orthopedics", email: "david.miller@example.com", phone: "+1 (555) 456-7890", doj: "2023-07-04" }
  ]);
  
  const [formData, setFormData] = useState({ name: "", specialty: "", email: "", phone: "",doj : "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // Mock functions for demonstration
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({...formData, [name]: value});
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      // Update existing doctor
      setDoctors(doctors.map(doctor => 
        doctor.id === editingId ? {...formData, id: editingId} : doctor
      ));
    } else {
      // Add new doctor
      const newDoctor = {
        ...formData,
        id: Math.max(0, ...doctors.map(d => d.id)) + 1
      };
      setDoctors([...doctors, newDoctor]);
    }
    clearForm();
  };
  
  const handleEdit = (doctor) => {
    setFormData({
      name: doctor.name,
      specialty: doctor.specialty,
      email: doctor.email,
      phone: doctor.phone,
      doj: doctor.doj
    });
    setIsEditing(true);
    setEditingId(doctor.id);
    setShowForm(true);
  };
  
  const handleDelete = (id) => {
    if(confirm("Are you sure you want to delete this doctor?")) {
      setDoctors(doctors.filter(doctor => doctor.id !== id));
    }
  };
const handleView = (doctorId) => {
  console.log(doctorId, `/super-admin/dashboard/doctorId/${doctorId}`);
  navigate(`/super-admin/dashboard/doctorId/${doctorId}`);
};

  const clearForm = () => {
    setFormData({ name: "", specialty: "", email: "", phone: "",doj: "" });
    setIsEditing(false);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex h-screen">
        {/* Sidebar would go here in a real implementation */}
        
        <div className="flex-1 overflow-auto">
          {/* Header */}
          {/* <header className="bg-white shadow-sm p-4 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">Doctors Management</h1>
            <div className="flex items-center space-x-4">
              <button className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              <img
                src="https://placehold.co/40x40"
                alt="User Avatar"
                className="h-10 w-10 rounded-full"
              />
            </div>
          </header> */}

          {/* Main Content */}
          <main className="p-6">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Doctors Directory</h2>
              <button 
                onClick={() => setShowForm(!showForm)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                {isEditing ? "Edit Doctor" : "Add New Doctor"}
              </button>
            </div>

            {/* Form Section */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">{isEditing ? "Edit Doctor" : "Add New Doctor"}</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">Specialty</label>
              <input
                type="text"
                id="specialty"
                name="specialty"
                value={formData.specialty}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="doj" className="block text-sm font-medium text-gray-700 mb-1">Date of Joining</label>
              <input
                type="date"
                id="doj"
                name="doj"
                value={formData.doj}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div className="md:col-span-2 flex justify-end space-x-4">
              <button type="button" className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50" onClick={clearForm}>Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                {isEditing ? "Update Doctor" : "Add Doctor"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Doctors Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Doctors List</h3>
          {doctors.length === 0 ? (
            <p className="text-gray-500">No doctors found. Add a new doctor to get started.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b">
                    <th className="pb-3 pl-4">Name</th>
                    <th className="pb-3">Specialty</th>
                    <th className="pb-3">Email</th>
                    <th className="pb-3">Phone</th>
                    <th className="pb-3">DOJ</th>
                    <th className="pb-3 text-right pr-19">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map(doctor => (
                    <tr key={doctor.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 pl-4">{doctor.name}</td>
                      <td className="py-3">
                        <span className="inline-block px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-800">
                          {doctor.specialty}
                        </span>
                      </td>
                      <td className="py-3">{doctor.email}</td>
                      <td className="py-3">{doctor.phone}</td>
                      <td className="py-3">{doctor.doj || "N/A"}</td>
                      <td className="py-3 text-right pr-4 space-x-2">
                      <button onClick={() => handleView(doctor.id)} className="text-yellow-600 hover:text-yellow-800">View</button>
                        <button onClick={() => handleEdit(doctor)} className="text-blue-600 hover:text-blue-800">Edit</button>
                        <button onClick={() => handleDelete(doctor.id)} className="text-red-600 hover:text-red-800">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
          </main>
        </div>
      </div>
    </div>
  );
}