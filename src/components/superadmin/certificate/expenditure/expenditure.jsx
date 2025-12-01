import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useExpenditureCertificateVM from "../../../../viewmodels/super admin/useExoenditureCertificateVM.js";
import { deleteExpenditureCertificate } from "../../../../models/super admin/expenditureCertificateSlice.js";
import Loader from "../../../Loader";
import ExpenditureForm from "./expenditureForm.jsx"; // Create later
import BackBtn from "../../../BackBtn";

const Expenditure = ({ onBack }) => {
  const dispatch = useDispatch();
  const { allExpenditure, isLoading } = useExpenditureCertificateVM();

  const [activeView, setActiveView] = useState("list");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const searchedData = useMemo(() => {
    if (!allExpenditure || !Array.isArray(allExpenditure)) return [];
    if (!searchQuery.trim()) return allExpenditure;

    const query = searchQuery.toLowerCase();
    return allExpenditure.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.sr_no?.toLowerCase().includes(query) ||
        item.id?.toString().includes(query) ||
        item.suffering?.toLowerCase().includes(query)
    );
  }, [allExpenditure, searchQuery]);

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete expenditure certificate for "${name}"?`)) {
      dispatch(deleteExpenditureCertificate(id));
    }
  };

  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedCertificate(null);
  };

  if (isLoading) return <Loader />;

  if (activeView === "create" || activeView === "edit") {
    return (
      <ExpenditureForm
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
          <BackBtn onBack={onBack} heading="Expenditure Certificates" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-7">
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search by name, SR No, or suffering"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
              />
            </div>
            <div className="text-gray-700 text-sm font-medium">
              Total:{" "}
              <span className="text-blue-700 font-bold">
                {searchedData.length}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedCertificate(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md shadow transition"
          >
            + Add Expenditure Certificate
          </button>
        </div>

        {searchedData.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border">
            <p className="text-gray-500">No expenditure certificates found</p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Sr No</th>
                  <th className="px-4 py-3 text-left">Patient Name</th>
                  <th className="px-4 py-3 text-left">Age</th>
                  <th className="px-4 py-3 text-left">Suffering From</th>
                  <th className="px-4 py-3 text-left">Financial Need</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {searchedData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{item.sr_no}</td>
                    <td className="px-4 py-3 font-medium">{item.name}</td>
                    <td className="px-4 py-3">{item.age}</td>
                    <td className="px-4 py-3">{item.suffering || "-"}</td>
                    <td className="px-4 py-3">{item.needs || "-"}</td>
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

export default Expenditure;
