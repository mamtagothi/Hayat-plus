import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useMedicalCertificateVM from "../../../../viewmodels/super admin/useMedicalCertificateVM.js";
import { deleteMedicalCertificate } from "../../../../models/super admin/medicalCertificateSlice.js";
import Loader from "../../../Loader";
import MedicalForm from "./medicalForm.jsx";
import BackBtn from "../../../BackBtn";

const Medical = ({ onBack }) => {
  const dispatch = useDispatch();
  const { allMedical, isLoading } = useMedicalCertificateVM();

  const [activeView, setActiveView] = useState("list");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const searchedData = useMemo(() => {
    if (!allMedical || !Array.isArray(allMedical)) return [];
    if (!searchQuery.trim()) return allMedical;

    const query = searchQuery.toLowerCase();
    return allMedical.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.diagnosis?.toLowerCase().includes(query) ||
        item.sr_no?.toLowerCase().includes(query)
    );
  }, [allMedical, searchQuery]);

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete medical certificate for "${name}"?`)) {
      dispatch(deleteMedicalCertificate(id));
    }
  };

  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedCertificate(null);
  };

  if (isLoading) return <Loader />;

  if (activeView === "create" || activeView === "edit") {
    return (
      <MedicalForm
        certificate={activeView === "create" ? null : selectedCertificate}
        mode={activeView}
        onBack={handleBackFromForm}
      />
    );
  }

  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <BackBtn onBack={onBack} heading="Medical Certificates" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-7">
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search by name, diagnosis, or SR No"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
              />
            </div>
            <div className="text-gray-700 text-sm font-medium">
              Total: <span className="text-blue-700 font-bold">{searchedData.length}</span>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedCertificate(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md shadow transition"
          >
            + Add Medical Certificate
          </button>
        </div>

        {searchedData.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border">
            <p className="text-gray-500">No medical certificates found</p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Sr No</th>
                  <th className="px-4 py-3 text-left">Patient Name</th>
                  <th className="px-4 py-3 text-left">Diagnosis</th>
                  <th className="px-4 py-3 text-left">Rest Advised</th>
                  <th className="px-4 py-3 text-left">Rest Period</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {searchedData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{item.sr_no}</td>
                    <td className="px-4 py-3 font-medium">{item.name}</td>
                    <td className="px-4 py-3">{item.diagnosis || "-"}</td>
                    <td className="px-4 py-3">{item.rest_for || "-"}</td>
                    <td className="px-4 py-3">
                      {item.rest_from} → {item.rest_to}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedCertificate(item);
                            setActiveView("edit");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded shadow"
                        >
                          <FiEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded shadow"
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

export default Medical;