import React, { useState } from "react";
import { AiOutlineLogout } from "react-icons/ai";
import useScalpVM from "../../viewmodels/sub admin/useScalpVM.js";
import Loader from "../../components/Loader.jsx";
import ScalpForm from "../../components/subadmin/scalp/scalpForm.jsx";

function Scalp() {
  const { allScalpData, loading } = useScalpVM();
//   const [selectedData, setSelectedData] = useState(null);
  const [activeTab, setActiveTab] = useState("list");

  const onBack = () => {
    setActiveTab("list");
  }

  if (loading) return <Loader />;
  if(activeTab === "add") return <ScalpForm onBack={onBack} />

  return (
    <div className="p-4 h-[calc(100vh-120px)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-2xl font-bold text-gray-800">Scalp Records</h4>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow"
            onClick={() => {setActiveTab("add")}}
          >
            + Add Data
          </button>
        </div>

        {allScalpData.length === 0 ? (
          <p className="text-gray-500">No scalp records found.</p>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-white">
                <tr className="text-left text-gray-700 font-semibold">
                  <th className="px-4 py-3">Sr. No</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Admit Date</th>
                  <th className="px-4 py-3">Discharge Date</th>
                  <th className="px-4 py-3">Age</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Mobile No.</th>
                  <th className="px-4 py-3">Amount (₹)</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {allScalpData.map((patient, index) => (
                  <tr key={patient.id || index} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3">{patient.patient_name || "N/A"}</td>
                    <td className="px-4 py-3">
                      {patient.datetime_admission?.split(" ")[0] || "N/A"}
                    </td>
                    <td className="px-4 py-3">
                      {patient.datetime_discharge?.split(" ")[0] || "Pending"}
                    </td>
                    <td className="px-4 py-3">{patient.age || "N/A"}</td>
                    <td className="px-4 py-3 capitalize">{patient.gender || "N/A"}</td>
                    <td className="px-4 py-3">{patient.mobile || "N/A"}</td>
                    <td className="px-4 py-3">{patient.fees || 0}</td>
                    <td className="px-4 py-3 flex justify-center items-center">
                      <button
                        className="bg-green-600 hover:bg-green-700 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                        // onClick={() => handleViewChange("discharge", patient)}
                      >
                        <AiOutlineLogout className="inline-block text-lg mr-1" />
                        Discharge
                      </button>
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

export default Scalp;
