import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useMedicineVM from "../../viewmodels/sub admin/useMedicineVM";
import { deleteMedicine } from "../../models/sub admin/medicineSlice.js"; // adjust path if needed
import Loader from "../../components/Loader.jsx";
import MedicineForm from "../../components/subadmin/medicine/MedicineForm.jsx"; // you will create this later

const Medicine = () => {
  const dispatch = useDispatch();
  const { allMedicine, isLoading } = useMedicineVM();

  const [activeView, setActiveView] = useState("list"); // "list" | "view" | "edit" | "create"
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Search filter
  const searchedData = useMemo(() => {
    if (!allMedicine) return [];
    if (!searchQuery.trim()) return allMedicine;

    const query = searchQuery.toLowerCase();
    return allMedicine.filter((med) => {
      return (
        med.medicine_name?.toLowerCase().includes(query) ||
        med.composition?.toLowerCase().includes(query) ||
        med.brand_name?.toLowerCase().includes(query) ||
        med.dosage?.toLowerCase().includes(query) ||
        med.id?.toString().includes(query)
      );
    });
  }, [allMedicine, searchQuery]);

  const handleDelete = (id, medicineName) => {
    if (window.confirm(`Are you sure you want to delete "${medicineName}"?`)) {
      dispatch(deleteMedicine(id)).then(() => {
        alert("Medicine deleted successfully!");
      });
    }
  };

  const onBack = () => {
    setActiveView("list");
    setSelectedMedicine(null);
  };

  // Loading state
  if (isLoading) return <Loader />;

  // View / Edit / Create Form (you will create MedicineForm later)
  if (
    activeView === "view" ||
    activeView === "edit" ||
    activeView === "create"
  ) {
    return (
      <MedicineForm
        medicine={activeView === "create" ? null : selectedMedicine}
        mode={activeView} // "view" | "edit" | "create"
        onBack={onBack}
      />
    );
  }

  // List View
  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Medicine Master List
          </h2>

          {/* Search */}
          <div className="relative w-full sm:w-96">
            <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg" />
            <input
              type="text"
              placeholder="Search by medicine name, composition, dosage..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
            />
          </div>

          {/* Add New Button */}
          <button
            onClick={() => {
              setSelectedMedicine(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-md transition"
          >
            + Add New Medicine
          </button>

          {/* Total Count */}
          <div className="text-gray-700 text-sm font-medium">
            Total Medicines:{" "}
            <span className="text-green-600 font-bold">
              {allMedicine?.length || 0}
            </span>
          </div>
        </div>

        {/* Table */}
        {searchedData.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <p className="text-gray-500 text-lg">
              {searchQuery
                ? "No medicines found matching your search"
                : "No medicines available"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr className="text-left text-gray-700">
                  <th className="px-4 py-3 text-center">Sr. No</th>
                  <th className="px-4 py-3">Medicine Name</th>
                  <th className="px-4 py-3">Composition</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3 text-center">Dosage</th>
                  <th className="px-4 py-3 text-center">Meal Time</th>
                  <th className="px-4 py-3 text-center">Default Qty</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {searchedData.map((med, index) => (
                  <tr key={med.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-center">{index + 1}</td>
                    <td className="px-4 py-3 font-medium">
                      {med.medicine_name || "-"}
                    </td>
                    <td className="px-4 py-3">{med.composition || "-"}</td>
                    <td className="px-4 py-3">{med.brand_name || "-"}</td>
                    <td className="px-4 py-3 text-center">
                      {med.dosage || "-"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {med.meal_time || "-"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {med.quantity || "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        {/* View */}
                        <button
                          onClick={() => {
                            setSelectedMedicine(med);
                            setActiveView("view");
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition"
                          title="View"
                        >
                          <FiEye size={16} />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => {
                            setSelectedMedicine(med);
                            setActiveView("edit");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-md transition"
                          title="Edit"
                        >
                          <FiEdit size={16} />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() =>
                            handleDelete(med.id, med.medicine_name)
                          }
                          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-md transition"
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

export default Medicine;
