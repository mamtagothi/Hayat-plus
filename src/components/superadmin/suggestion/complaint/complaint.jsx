import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useComplaintVM from "../../../../viewmodels/sub admin/useComplaintVM.js";
import { deleteComplaint } from "../../../../models/sub admin/complaintSlice.js"; // adjust path if needed
import Loader from "../../../Loader.jsx";
import ComplaintForm from "./complaintForm.jsx"; // You'll create this later
import BackBtn from "../../../BackBtn.jsx";

const Complaint = ({ onBack }) => {
  const dispatch = useDispatch();
  const { allComplaints, isLoading } = useComplaintVM();

  const [activeView, setActiveView] = useState("list"); // "list" | "edit" | "create"
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Search functionality
  const searchedData = useMemo(() => {
    if (!allComplaints || !Array.isArray(allComplaints)) return [];
    if (!searchQuery.trim()) return allComplaints;

    const query = searchQuery.toLowerCase();
    return allComplaints.filter(
      (complaint) =>
        complaint.name?.toLowerCase().includes(query) ||
        complaint.id?.toString().includes(query)
    );
  }, [allComplaints, searchQuery]);

  // Handle Delete
  const handleDelete = (id, complaintName) => {
    if (window.confirm(`Are you sure you want to delete "${complaintName}"?`)) {
      dispatch(deleteComplaint(id)).then(() => {
        alert("Complaint deleted successfully!");
      });
    }
  };

  // Back handler for form
  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedComplaint(null);
  };

  // Loading State
  if (isLoading) return <Loader />;

  // Form View (Create or Edit)
  if (activeView === "create" || activeView === "edit") {
    return (
      <ComplaintForm
        complaint={activeView === "create" ? null : selectedComplaint}
        mode={activeView} // "create" or "edit"
        onBack={handleBackFromForm}
      />
    );
  }

  // List View
  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-4">
          <BackBtn onBack={onBack} heading="Auto Suggested Complaints" />
        </div>

        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          {/* Search Bar */}

          <div className="flex items-center gap-7">
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search complaints by name or ID"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 cursor-pointer border placeholder:text-blue-700 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
              />
            </div>

            {/* Total Count */}
            <div className="text-gray-700 text-sm font-medium">
              Total Complaints:{" "}
              <span className="text-blue-700 font-semibold">
                {searchedData.length}
              </span>
            </div>
          </div>

          {/* Add New Button */}
          <button
            onClick={() => {
              setSelectedComplaint(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer font-medium py-2 px-4 rounded-md shadow-sm transition-colors"
          >
            + Add Complaint
          </button>
        </div>

        {/* Table or Empty State */}
        {searchedData.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-200">
            <p className="text-gray-500 text-lg">
              {searchQuery
                ? "No complaints found for this search"
                : "No complaints available"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-white">
                <tr className="text-left text-gray-700 font-medium">
                  <th className="px-4 py-3 text-center">Sr. No</th>
                  <th className="px-4 py-3">Complaint Name</th>
                  <th className="px-4 py-3 text-center">ID</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {searchedData.map((complaint, index) => (
                  <tr
                    key={complaint.id}
                    className="hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3 text-center">{index + 1}</td>
                    <td className="px-4 py-3">{complaint.name || "-"}</td>
                    <td className="px-4 py-3 text-center">{complaint.id}</td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        {/* Edit */}
                        <button
                          onClick={() => {
                            setSelectedComplaint(complaint);
                            setActiveView("edit");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-md shadow-sm transition"
                          title="Edit"
                        >
                          <FiEdit size={16} />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() =>
                            handleDelete(complaint.id, complaint.name)
                          }
                          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-md shadow-sm transition"
                          title="Delete"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Complaint;
