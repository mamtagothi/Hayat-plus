import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useHistoryVM from "../../../../viewmodels/sub admin/useHIstoryVM";
import { deleteHistory } from "../../../../models/sub admin/pastHistorySlice.js"; // Adjust path if needed
import Loader from "../../../Loader.jsx";
import PastHistoryForm from "./historyForm.jsx"; // You'll create this next
import BackBtn from "../../../BackBtn.jsx";

const PastHistory = ({ onBack }) => {
  const dispatch = useDispatch();
  const { allHistory, isLoading } = useHistoryVM();

  const [activeView, setActiveView] = useState("list"); // "list" | "create" | "edit"
  const [selectedHistory, setSelectedHistory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Search functionality
  const searchedData = useMemo(() => {
    if (!allHistory || !Array.isArray(allHistory)) return [];
    if (!searchQuery.trim()) return allHistory;

    const query = searchQuery.toLowerCase();
    return allHistory.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.id?.toString().includes(query)
    );
  }, [allHistory, searchQuery]);

  // Handle Delete
  const handleDelete = (id, historyName) => {
    if (window.confirm(`Are you sure you want to delete "${historyName}"?`)) {
      dispatch(deleteHistory(id)).then(() => {
        alert("Past history deleted successfully!");
      });
    }
  };

  // Back from form
  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedHistory(null);
  };

  // Loading state
  if (isLoading) return <Loader />;

  // Form View (Create / Edit)
  if (activeView === "create" || activeView === "edit") {
    return (
      <PastHistoryForm
        historyItem={activeView === "create" ? null : selectedHistory}
        mode={activeView}
        onBack={handleBackFromForm}
      />
    );
  }

  // List View
  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Back Button + Heading */}
        <div className="mb-6">
          <BackBtn onBack={onBack} heading="Auto suggested Past Medical History" />
        </div>

        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-7 w-full sm:w-auto">
            {/* Search Bar */}
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm placeholder:text-gray-500"
              />
            </div>

            {/* Total Count */}
            <div className="text-gray-700 text-sm font-medium whitespace-nowrap">
              Total Items:{" "}
              <span className="text-blue-700 font-bold text-lg">
                {searchedData.length}
              </span>
            </div>
          </div>

          {/* Add New Button */}
          <button
            onClick={() => {
              setSelectedHistory(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md shadow-sm transition-colors whitespace-nowrap"
          >
            + Add Past History
          </button>
        </div>

        {/* Table or Empty State */}
        {searchedData.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-lg">
              {searchQuery
                ? "No past history items found matching your search"
                : "No past history items available"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <tr className="text-left text-gray-700 font-semibold">
                  <th className="px-6 py-4 text-center">Sr. No</th>
                  <th className="px-6 py-4">Past History Name</th>
                  <th className="px-6 py-4 text-center">ID</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {searchedData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="hover:bg-blue-50 transition duration-150"
                  >
                    <td className="px-6 py-4 text-center text-gray-600">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {item.name || "-"}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">
                      {item.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        {/* Edit */}
                        <button
                          onClick={() => {
                            setSelectedHistory(item);
                            setActiveView("edit");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-lg transition shadow"
                          title="Edit"
                        >
                          <FiEdit size={16} />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-lg transition shadow"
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

export default PastHistory;
