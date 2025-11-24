import { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import useStaffVM from "../../viewmodels/sub admin/useStaffVM";
import StaffForm from "../../components/superadmin/staff/staffaddForm";
import { useDispatch } from "react-redux";
import {
  createStaff,
  updateStaff,
  deleteStaff,
} from "../../models/sub admin/staffSlice.js";
import Loader from "../../components/Loader.jsx";
import { FaEye } from "react-icons/fa";
import StaffPayment from "../../components/superadmin/staff/viewScreen.jsx";
import { BsCashCoin } from "react-icons/bs";
import TransactionScreen from "../../components/superadmin/staff/transactioScreen.jsx";

export default function StaffList() {
  const { allStaff, changeStatus, isLoading } = useStaffVM();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("All");
  const [view, setView] = useState("");

  // Available departments for filtering
  const departments = Array.from(
    new Set(allStaff.map((staff) => staff.department))
  );
  departments.unshift("All");

  // Filter staff members based on search and department filter
  const filteredStaff = allStaff.filter((staff) => {
    const matchesSearch =
      staff.staff_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment =
      filterDepartment === "All" || staff.department === filterDepartment;

    return matchesSearch && matchesDepartment;
  });

  const onBack = () => {
    setView("");
  };

  const [editableData, setEditableData] = useState(null);

  const dispatch = useDispatch();

  if (view === "add" || view === "edit") {
    return (
      <StaffForm
        onBack={onBack}
        initialData={editableData}
        onSubmit={async (fd) => {
          if (view === "add") {
            const data = await dispatch(createStaff(fd));
            if (data.payload.status === "success") {
              changeStatus();
              onBack();
            } else {
              alert("something went wrong");
            }
          } else {
            const data = await dispatch(
              updateStaff({ data: fd, id: editableData.id })
            );

            if (data.payload.status === "success") {
              changeStatus();
              onBack();
              setEditableData(null);
            } else {
              alert("something went wrong");
            }
          }
        }}
      />
    );
  }

  if (view === "view") {
    return <StaffPayment onBack={onBack} data={editableData} />;
  }

  if (view === "pay") {
    return <TransactionScreen onBack={onBack} data={editableData} />;
  }

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="bg-gray-100">
      <div className="flex">
        {/* Sidebar would go here in a real implementation */}

        <div className="flex-1 overflow-auto">
          {/* Header */}

          {/* Main Content */}
          <main className="p-3">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">
                Staff Directory
              </h2>
              {/* Search, Filter, and Add Button grouped on the right for better alignment and to eliminate excessive outer gaps around the search/filter card */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-4">
                {/* Search and Filter card – reduced horizontal padding (px-2) to shrink side space; increased overall section width via larger fixed widths on larger screens */}
                <div className="bg-white rounded-lg shadow py-3 px-2 w-full md:w-auto">
                  <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:gap-4">
                    <div className="w-full md:w-[420px] relative">
                      {" "}
                      {/* Increased width for search input area; w-full on mobile for responsiveness */}
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg
                          className="h-5 w-5 text-gray-400"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                            clipRule="evenodd"
                          />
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
                    <div className="w-full md:w-[180px]">
                      {" "}
                      {/* Reasonable fixed width for department filter on larger screens */}
                      <select
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        value={filterDepartment}
                        onChange={(e) => setFilterDepartment(e.target.value)}
                      >
                        {departments.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept === "All" ? "All Departments" : dept}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setView("add");
                    setEditableData(null);
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg flex items-center w-full md:w-auto justify-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Add New Staff
                </button>
              </div>
            </div>

            {/* Staff List */}
            {/* <div className="bg-white rounded-lg shadow overflow-hidden"> */}
            <div>
              {/* <h3 className="text-lg font-semibold mb-4">Staff List</h3> */}
              {filteredStaff.length === 0 ? (
                <p className="text-gray-500">
                  No staff members found matching your criteria.
                </p>
              ) : (
                <div className="rounded-lg border border-gray-200 shadow-sm">
                  {/* Scrollable body */}
                  <div className="max-h-[calc(100vh-220px)] overflow-y-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                      {/* Table Head */}
                      <thead className="sticky top-0 bg-white z-10 shadow-sm">
                        <tr className="text-left text-gray-700 font-semibold">
                          <th className="px-4 py-3">Sr. No</th>
                          <th className="px-4 py-3">Staff Name</th>
                          <th className="px-4 py-3">Department</th>
                          <th className="px-4 py-3">Mobile No</th>
                          <th className="px-4 py-3">Email</th>
                          <th className="px-4 py-3">Address</th>
                          <th className="px-4 py-3">Date of Joining</th>
                          <th className="px-4 py-3">Staff ID</th>
                          <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                      </thead>

                      {/* Table Body */}
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredStaff.map((member, index) => (
                          <tr
                            key={member.id || index}
                            className="hover:bg-gray-50"
                          >
                            <td className="px-4 py-3">{index + 1}</td>
                            <td className="px-4 py-3">
                              {member.staff_name || "N/A"}
                            </td>
                            <td className="px-4 py-3">
                              {member.department || "N/A"}
                            </td>
                            <td className="px-4 py-3">
                              {member.mobile_no || "N/A"}
                            </td>
                            <td
                              className="px-4 py-3  max-w-[150px] truncate"
                              title={member.email}
                            >
                              {member.email || "N/A"}
                            </td>
                            <td
                              className="px-4 py-3 max-w-[200px] truncate"  
                              title={member.address}
                            >
                              {member.address || "N/A"}
                            </td>
                            <td className="px-4 py-3">
                              {member.date_of_joining || "N/A"}
                            </td>
                            <td className="px-4 py-3">{member.id || "N/A"}</td>

                            {/* Actions */}
                            <td className="px-4 py-3 flex gap-2 justify-center flex-nowrap">
                              <button
                                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-[12px] flex items-center gap-1"
                                onClick={() => {
                                  setView("edit");
                                  setEditableData(member);
                                }}
                              >
                                <FiEdit className="text-sm" />
                                Edit
                              </button>
                              <button
                                className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-md text-[12px] flex items-center gap-1"
                                onClick={() => {
                                  setView("pay");
                                  setEditableData(member);
                                }}
                              >
                                <BsCashCoin className="text-sm" />
                                Pay
                              </button>
                              <button
                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-[12px] flex items-center gap-1"
                                onClick={() => {
                                  setView("view");
                                  setEditableData(member);
                                }}
                              >
                                <FaEye className="text-sm" />
                                View
                              </button>
                              <button
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-[12px] flex items-center gap-1"
                                onClick={async () => {
                                  const confirm = window.confirm(
                                    "Are you sure you want to delete this data?"
                                  );
                                  if (confirm) {
                                    await dispatch(deleteStaff(member.id));
                                    changeStatus();
                                  }
                                }}
                              >
                                <FiTrash2 className="text-sm" />
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
            {/* </div> */}
          </main>
        </div>
      </div>
    </div>
  );
}
