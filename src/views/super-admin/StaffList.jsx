import { useState } from "react";

export default function StaffList() {
  // Mock data for demonstration
  const [staffMembers, setStaffMembers] = useState([
    { id: 1, name: "James Wilson", role: "Nurse", email: "james.wilson@example.com", phone: "+1 (555) 111-2222", department: "Emergency" },
    { id: 2, name: "Maria Garcia", role: "Lab Technician", email: "maria.garcia@example.com", phone: "+1 (555) 222-3333", department: "Laboratory" },
    { id: 3, name: "John Smith", role: "Receptionist", email: "john.smith@example.com", phone: "+1 (555) 333-4444", department: "Front Desk" },
    { id: 4, name: "Lisa Chen", role: "Pharmacist", email: "lisa.chen@example.com", phone: "+1 (555) 444-5555", department: "Pharmacy" }
  ]);
  
  const [formData, setFormData] = useState({ name: "", role: "", email: "", phone: "", department: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("All");
  
  // Available departments for filtering
  const departments = ["All", "Emergency", "Laboratory", "Front Desk", "Pharmacy", "Radiology", "Administration"];
  
  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({...formData, [name]: value});
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      // Update existing staff member
      setStaffMembers(staffMembers.map(staff => 
        staff.id === editingId ? {...formData, id: editingId} : staff
      ));
    } else {
      // Add new staff member
      const newStaff = {
        ...formData,
        id: Math.max(0, ...staffMembers.map(s => s.id)) + 1
      };
      setStaffMembers([...staffMembers, newStaff]);
    }
    clearForm();
  };
  
  // Edit staff member
  const handleEdit = (staff) => {
    setFormData({
      name: staff.name,
      role: staff.role,
      email: staff.email,
      phone: staff.phone,
      department: staff.department
    });
    setIsEditing(true);
    setEditingId(staff.id);
    setShowForm(true);
  };
  
  // Delete staff member
  const handleDelete = (id) => {
    setStaffMembers(staffMembers.filter(staff => staff.id !== id));
  };
  
  // Clear form
  const clearForm = () => {
    setFormData({ name: "", role: "", email: "", phone: "", department: "" });
    setIsEditing(false);
    setEditingId(null);
    setShowForm(false);
  };

  // Filter staff members based on search and department filter
  const filteredStaff = staffMembers.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          staff.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          staff.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = filterDepartment === "All" || staff.department === filterDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  // Get department color based on department name
  const getDepartmentColor = (department) => {
    const colors = {
      "Emergency": "bg-red-100 text-red-800",
      "Laboratory": "bg-blue-100 text-blue-800",
      "Front Desk": "bg-green-100 text-green-800",
      "Pharmacy": "bg-purple-100 text-purple-800",
      "Radiology": "bg-yellow-100 text-yellow-800",
      "Administration": "bg-gray-100 text-gray-800"
    };
    return colors[department] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex h-screen">
        {/* Sidebar would go here in a real implementation */}
        
        <div className="flex-1 overflow-auto">
          {/* Header */}
       

          {/* Main Content */}
          <main className="p-6">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Staff Directory</h2>
              <button 
                onClick={() => setShowForm(!showForm)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                {isEditing ? "Edit Staff Member" : "Add New Staff"}
              </button>
            </div>

            {/* Staff Form */}
            {showForm && (
              <div className="bg-white rounded-lg shadow p-6 mb-6 transition-all">
                <h3 className="text-lg font-semibold mb-4">{isEditing ? 'Edit Staff Member' : 'Add New Staff Member'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <input
                      type="text"
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="">Select Department</option>
                      {departments.filter(d => d !== "All").map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div className="flex items-end">
                    <div className="flex justify-end space-x-4 w-full">
                      <button 
                        type="button" 
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                        onClick={clearForm}
                      >
                        Cancel
                      </button>
                      <button 
                        type="button" 
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
                        onClick={handleSubmit}
                      >
                        {isEditing ? 'Update Staff' : 'Add Staff'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="w-full md:w-1/2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search staff by name, role, or email..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="w-full md:w-1/4">
                  <select
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={filterDepartment}
                    onChange={(e) => setFilterDepartment(e.target.value)}
                  >
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept === "All" ? "All Departments" : dept}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            {/* Staff List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Staff List</h3>
                {filteredStaff.length === 0 ? (
                  <p className="text-gray-500">No staff members found matching your criteria.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left border-b">
                          <th className="pb-3 pl-4">Name</th>
                          <th className="pb-3">Role</th>
                          <th className="pb-3">Department</th>
                          <th className="pb-3">Email</th>
                          <th className="pb-3">Phone</th>
                          <th className="pb-3 text-right pr-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStaff.map(staff => (
                          <tr key={staff.id} className="border-b hover:bg-gray-50">
                            <td className="py-4 pl-4">{staff.name}</td>
                            <td className="py-4">{staff.role}</td>
                            <td className="py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDepartmentColor(staff.department)}`}>
                                {staff.department}
                              </span>
                            </td>
                            <td className="py-4">{staff.email}</td>
                            <td className="py-4">{staff.phone}</td>
                            <td className="py-4 text-right pr-4">
                              <button 
                                className="text-blue-600 hover:text-blue-800 font-medium"
                                onClick={() => handleEdit(staff)}
                              >
                                Edit
                              </button>
                              <button 
                                className="text-red-600 hover:text-red-800 font-medium ml-2"
                                onClick={() => handleDelete(staff.id)}
                              >
                                Delete
                              </button>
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