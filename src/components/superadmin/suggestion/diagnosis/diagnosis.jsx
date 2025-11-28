// components/subadmin/diagnosis/Diagnosis.jsx

import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useDiagnosisVM from "../../../../viewmodels/sub admin/useDiagnosisVM";
import { deleteDiagnosis } from "../../../../models/sub admin/diagnosisSlice";
import Loader from "../../../Loader.jsx";
import DiagnosisForm from "./DiagnosisForm.jsx"; // You'll create this later
import BackBtn from "../../../BackBtn.jsx";

const Diagnosis = ({ onBack }) => {
  const dispatch = useDispatch();
  const { diagnosisList, isLoading: diagnosisLoading } = useDiagnosisVM();

  const [activeView, setActiveView] = useState("list"); // "list" | "create" | "edit"
  const [selectedDiagnosis, setSelectedDiagnosis] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Search functionality
  const searchedData = useMemo(() => {
    if (!diagnosisList || !Array.isArray(diagnosisList)) return [];
    if (!searchQuery.trim()) return diagnosisList;

    const query = searchQuery.toLowerCase();
    return diagnosisList.filter(
      (item) =>
        item.diagnosis_name?.toLowerCase().includes(query) ||
        item.id?.toString().includes(query)
    );
  }, [diagnosisList, searchQuery]);

  // Handle Delete
  const handleDelete = (id, diagnosisName) => {
    if (window.confirm(`Are you sure you want to delete "${diagnosisName}"?`)) {
      dispatch(deleteDiagnosis(id)).then(() => {
        alert("Diagnosis deleted successfully!");
      });
    }
  };

  // Back from form
  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedDiagnosis(null);
  };

  // Loading state
  if (diagnosisLoading) return <Loader />;

  // Form View (Create / Edit) — will be added later
  if (activeView === "create" || activeView === "edit") {
    return (
      <DiagnosisForm
        diagnosis={activeView === "create" ? null : selectedDiagnosis}
        mode={activeView}
        onBack={handleBackFromForm}
      />
    );
  }

  // List View
  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-6">
          <BackBtn onBack={onBack} heading="Auto Suggested Diagnosis" />
        </div>

        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full sm:w-auto">
            {/* Search Bar */}
            <div className="relative w-full sm:w-96">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search diagnosis by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm placeholder:text-gray-500 transition"
              />
            </div>

            {/* Total Count */}
            <div className="text-gray-700 font-medium">
              Total Diagnoses:{" "}
              <span className="text-blue-700 font-bold text-lg">
                {searchedData.length}
              </span>
            </div>
          </div>

          {/* Add New Button */}
          <button
            onClick={() => {
              setSelectedDiagnosis(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg shadow-md transition whitespace-nowrap"
          >
            + Add Diagnosis
          </button>
        </div>

        {/* Table or Empty State */}
        {searchedData.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-16 text-center">
            <p className="text-gray-500 text-lg">
              {searchQuery
                ? "No diagnosis found matching your search"
                : "No diagnosis available yet"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <tr className="text-left text-gray-700 font-semibold">
                  <th className="px-6 py-4 text-center">Sr. No</th>
                  <th className="px-6 py-4">Diagnosis Name</th>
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
                    <td className="px-6 py-4 font-medium text-gray-800 max-w-md">
                      <div className="truncate" title={item.diagnosis_name}>
                        {item.diagnosis_name || "-"}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">
                      {item.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        {/* Edit */}
                        <button
                          onClick={() => {
                            setSelectedDiagnosis(item);
                            setActiveView("edit");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-lg transition shadow"
                          title="Edit Diagnosis"
                        >
                          <FiEdit size={16} />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() =>
                            handleDelete(item.id, item.diagnosis_name)
                          }
                          className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-lg transition shadow"
                          title="Delete Diagnosis"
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

export default Diagnosis;
