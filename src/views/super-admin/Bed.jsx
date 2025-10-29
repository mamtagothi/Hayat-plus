import { useState } from "react";
import useBedVM from "../../viewmodels/sub admin/useBedVM.js";
import Loader from "../../components/Loader.jsx";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
import AddBedModal from "../../components/subadmin/bed/Add bed pop up/bedForm.jsx";

export default function BedManagement() {
  const [filter, setFilter] = useState("all");
  const { allBeds, clearForm, removeBed } = useBedVM();
  const [showBedForm, setShowBedForm] = useState(false);
  const [editableData, setEditableData] = useState(null);

  const onClose = () => {
    setShowBedForm(false);
    clearForm();
  };

  const filteredBeds =
    filter === "all" ? allBeds : allBeds.filter((bed) => bed.status === filter);

  return (
    <>
      {showBedForm && (
        <AddBedModal onClose={onClose} editableData={editableData} />
      )}
      <div className="p-4 md:p-8">
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 bg-gray-100 border-b border-gray-200 p-4 mb-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Bed Management</h1>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${
                  filter === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                All ({allBeds.length})
              </button>
              <button
                onClick={() => setFilter("occupied")}
                className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${
                  filter === "occupied"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Occupied (
                {allBeds.filter((b) => b.status === "occupied").length})
              </button>
              <button
                onClick={() => setFilter("vacant")}
                className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${
                  filter === "vacant"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Vacant ({allBeds.filter((b) => b.status === "vacant").length})
              </button>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow transition-colors"
                onClick={() => {
                  setShowBedForm(true);
                  setEditableData(null);
                }}
              >
                + Add Bed
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Table */}
        {allBeds.length === 0 ? (
          <Loader />
        ) : (
          <div className="overflow-x-auto shadow rounded-xl">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr className="text-left text-gray-700">
                  <th className="px-4 py-3 text-center">Sr. No</th>
                  <th className="px-4 py-3 text-center">Bed ID</th>
                  <th className="px-4 py-3 text-center">Ward</th>
                  <th className="px-4 py-3 text-center">Bed Number</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBeds.map((bed, index) => (
                  <tr key={bed.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-center">{index + 1}</td>
                    <td className="px-4 py-3 text-center">{bed.id}</td>
                    <td className="px-4 py-3 text-center">{bed.name}</td>
                    <td className="px-4 py-3 text-center">{bed.bed_number}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          bed.status === "occupied"
                            ? "bg-red-100 text-red-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {bed.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center items-center space-x-2">
                        <button
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs transition-colors"
                          title="Update"
                          onClick={() => {
                            setEditableData(bed);
                            setShowBedForm(true);
                          }}
                        >
                          <FiEdit className="text-sm" />
                          <span className="hidden sm:inline">Update</span>
                        </button>
                        <button
                          className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs transition-colors"
                          title="Delete"
                          onClick={() => removeBed(bed.id)}
                        >
                          <FiTrash2 className="text-sm" />
                          <span className="hidden sm:inline">Delete</span>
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
    </>
  );
}
