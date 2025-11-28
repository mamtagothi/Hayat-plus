// components/subadmin/diet/Diet.jsx

import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useDietSuggestionVM from "../../../../viewmodels/sub admin/useDietVM";
import { deleteDiagnosis as deleteDiet } from "../../../../models/sub admin/dietSuggestionSlice";
import Loader from "../../../Loader.jsx";
import DietForm from "./deitForm.jsx";
import BackBtn from "../../../BackBtn.jsx";

const Diet = ({ onBack }) => {
  const dispatch = useDispatch();
  const { allDietSuggestion, isLoading: deitLoading } = useDietSuggestionVM();

  const [activeView, setActiveView] = useState("list");
  const [selectedDiet, setSelectedDiet] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const searchedData = useMemo(() => {
    if (!allDietSuggestion || !Array.isArray(allDietSuggestion)) return [];
    if (!searchQuery.trim()) return allDietSuggestion;

    const query = searchQuery.toLowerCase();
    return allDietSuggestion.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.id?.toString().includes(query)
    );
  }, [allDietSuggestion, searchQuery]);

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      dispatch(deleteDiet(id)).then(() => {
        alert("Diet suggestion deleted successfully!");
      });
    }
  };

  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedDiet(null);
  };

  if (deitLoading) return <Loader />;

  if (activeView === "create" || activeView === "edit") {
    return (
      <DietForm
        dietItem={activeView === "create" ? null : selectedDiet}
        mode={activeView}
        onBack={handleBackFromForm}
      />
    );
  }

  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto bg-gray-50">
      <div className="max-w-7xl mx-auto">

        <div className="mb-6">
          <BackBtn onBack={onBack} heading="Diet Suggestions" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full sm:w-auto">
            <div className="relative w-full sm:w-96">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search diet suggestions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm placeholder:text-gray-500 transition"
              />
            </div>

            <div className="text-gray-700 font-medium">
              Total Suggestions:{" "}
              <span className="text-blue-700 font-bold text-lg">
                {searchedData.length}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedDiet(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg shadow-md transition whitespace-nowrap"
          >
            + Add Diet Suggestion
          </button>
        </div>

        {searchedData.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-16 text-center">
            <p className="text-gray-500 text-lg">
              {searchQuery ? "No diet suggestions found" : "No diet suggestions available yet"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <tr className="text-left text-gray-700 font-semibold">
                  <th className="px-6 py-4 text-center">Sr. No</th>
                  <th className="px-6 py-4">Diet Suggestion</th>
                  <th className="px-6 py-4 text-center">ID</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {searchedData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-blue-50 transition duration-150">
                    <td className="px-6 py-4 text-center text-gray-600">{index + 1}</td>
                    <td className="px-6 py-4 font-medium text-gray-800 max-w-md">
                      <div className="truncate" title={item.name}>
                        {item.name || "-"}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">{item.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => {
                            setSelectedDiet(item);
                            setActiveView("edit");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-lg transition shadow"
                          title="Edit"
                        >
                          <FiEdit size={16} />
                        </button>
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

export default Diet;
