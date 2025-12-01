import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useBirthCertificateVM from "../../../../viewmodels/super admin/useBithCertificateVM.js";
import { deleteBirthCertificate } from "../../../../models/super admin/birthCertificateSlice.js";
import Loader from "../../../Loader";
// import BirthForm from "../../../../components/superadmin/certificate/"; // You'll create this later
import BackBtn from "../../../BackBtn";

const Birth = ({ onBack }) => {
  const dispatch = useDispatch();
  const { allBirth, isLoading } = useBirthCertificateVM();

  console.log(allBirth, "all birth");
  

  const [activeView, setActiveView] = useState("list");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const searchedData = useMemo(() => {
    if (!allBirth || !Array.isArray(allBirth)) return [];
    if (!searchQuery.trim()) return allBirth;

    const query = searchQuery.toLowerCase();
    return allBirth.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.sr_no?.toLowerCase().includes(query) ||
        item.id?.toString().includes(query)
    );
  }, [allBirth, searchQuery]);

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete birth certificate for "${name}"?`)) {
      dispatch(deleteBirthCertificate(id));
    }
  };

  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedCertificate(null);
  };

  if (isLoading) return <Loader />;

  if (activeView === "create" || activeView === "edit") {
    return (
      <BirthForm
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
          <BackBtn onBack={onBack} heading="Birth Certificates" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-7">
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search by name, SR No, or ID"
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
            + Add Birth Certificate
          </button>
        </div>

        {searchedData.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border">
            <p className="text-gray-500">No birth certificates found</p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Sr No</th>
                  <th className="px-4 py-3 text-left">Baby Name</th>
                  <th className="px-4 py-3 text-left">Gender</th>
                  <th className="px-4 py-3 text-left">DOB</th>
                  <th className="px-4 py-3 text-left">Weight</th>
                  <th className="px-4 py-3 text-left">Mode</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {searchedData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{item.sr_no}</td>
                    <td className="px-4 py-3 font-medium">{item.name}</td>
                    <td className="px-4 py-3">{item.gender}</td>
                    <td className="px-4 py-3">{item.bod}</td>
                    <td className="px-4 py-3">{item.weight}</td>
                    <td className="px-4 py-3">{item.mode}</td>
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

export default Birth;