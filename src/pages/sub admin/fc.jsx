import React, { useEffect, useMemo, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import { FiEdit, FiPrinter } from "react-icons/fi";
import { format, subDays, addDays, isSameDay } from "date-fns";
import Loader from "../../components/Loader";
import useFcVM from "../../viewmodels/sub admin/useFcVM";
import AddFcForm from "../../components/subadmin/fc/addFcForm";
import UpdateFcForm from "../../components/subadmin/fc/updateFcForm";
import PrintFc from "../../components/subadmin/fc/printFc";

function Fc() {
  const { isLoading, allPatient, isError, clearFormData } = useFcVM();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [activeTab, setActiveTab] = useState("list");
  const [patientData, setPatientData] = useState(null);

  useEffect(() => {
    const filtered = allPatient.filter((p) =>
      isSameDay(new Date(p.date), currentDate)
    );
    setFilteredPatients(filtered);
  }, [allPatient, currentDate]);

  const handleSearch = (query) => setSearchQuery(query);
  const handlePrevDate = () => setCurrentDate((prev) => subDays(prev, 1));
  const handleNextDate = () => setCurrentDate((prev) => addDays(prev, 1));

  const searchedPatients = useMemo(() => {
    if (!searchQuery.trim()) return filteredPatients;
    const lowerQuery = searchQuery.toLowerCase();
    return filteredPatients.filter((p) => {
      const nameMatch = p.patient_name?.toLowerCase().includes(lowerQuery);
      const idMatch = p.id?.toString().includes(lowerQuery);
      const mobileMatch = p.mobile_no?.toString().includes(lowerQuery);
      return nameMatch || idMatch || mobileMatch;
    });
  }, [searchQuery, filteredPatients]);

  const onBack = () => {
    setActiveTab("list");
  };

  if (isLoading) return <Loader />;
  if (isError)
    return <div className="p-4 text-red-600">Error loading FC data.</div>;
  if (activeTab === "add") return <AddFcForm onBack={onBack} />;
  if (activeTab === "update")
    return <UpdateFcForm onBack={onBack} patientData={patientData} />;
  if (activeTab === "print") return <PrintFc patient={patientData} onBack={onBack} />;

  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            FC Patient Records
          </h2>

          <div className="relative w-full sm:w-80">
            <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg" />
            <input
              type="text"
              placeholder="Search by name, ID, or mobile"
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border placeholder:text-blue-700 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrevDate}
                className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
              >
                Previous
              </button>

              <input
                type="date"
                value={format(currentDate, "yyyy-MM-dd")}
                onChange={(e) => setCurrentDate(new Date(e.target.value))}
                className="px-3 py-1.5 border border-gray-300 rounded-md shadow-sm text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <button
                onClick={handleNextDate}
                className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
              >
                Next
              </button>
            </div>
            <div className="text-gray-700 text-sm sm:text-base font-medium">
              Total Patients:{" "}
              <span className="text-blue-600 font-semibold">
                {allPatient.length}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setActiveTab("add");
              clearFormData();
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow transition-colors"
          >
            + Add FC
          </button>
        </div>

        {searchedPatients.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <p className="text-gray-500 text-lg">No patients found</p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-white">
                <tr className="text-left text-gray-700">
                  <th className="px-4 py-3 text-center">Sr. No</th>
                  <th className="px-4 py-3 text-center">Name</th>
                  <th className="px-4 py-3 text-center">Patient ID</th>
                  <th className="px-4 py-3 text-center">Refer By</th>
                  <th className="px-4 py-3 text-center">Complaints</th>
                  <th className="px-4 py-3 text-center">Date</th>
                  <th className="px-4 py-3 text-center">Age</th>
                  <th className="px-4 py-3 text-center">Gender</th>
                  <th className="px-4 py-3 text-center">Mobile No.</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {searchedPatients.map((patient, index) => (
                  <tr key={patient.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-center">{index + 1}</td>
                    <td className="px-4 py-3 text-center">
                      {patient.patient_name}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {patient.patient_condition?.id || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {patient.referrer || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {patient.patient_condition?.complaints
                        ?.map((c) => c.name)
                        .join(", ") || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {patient.date || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {patient.age || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {patient.gender || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {patient.mobile_no || "N/A"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center items-center space-x-2">
                        <button
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                          onClick={() => {
                            setActiveTab("update");
                            setPatientData(patient);
                          }}
                        >
                          <FiEdit className="text-sm" />
                          <span className="hidden sm:inline">Update</span>
                        </button>
                        <button
                          className="bg-yellow-500 hover:bg-yellow-600 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                          onClick={() => {
                            setActiveTab("print");
                            setPatientData(patient);
                          }}
                        >
                          <FiPrinter className="text-sm" />
                          <span className="hidden sm:inline">Print</span>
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
}

export default Fc;
