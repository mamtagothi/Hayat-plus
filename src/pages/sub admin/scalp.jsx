import React, { useEffect, useMemo, useState } from "react";
import { AiOutlineLogout, AiOutlineSearch } from "react-icons/ai";
import useScalpVM from "../../viewmodels/sub admin/useScalpVM.js";
import Loader from "../../components/Loader.jsx";
import ScalpForm from "../../components/subadmin/scalp/scalpForm.jsx";
import useBedVM from "../../viewmodels/sub admin/useBedVM.js";
import DischargeForm from "../../components/subadmin/ipd/discharge form/discharge.jsx";
import { addDays, format, isSameDay, subDays } from "date-fns";

function Scalp() {
  const { allScalpData, loading, updateScalpData } = useScalpVM();
  const { updateBedStatus } = useBedVM();
  const [selectedData, setSelectedData] = useState(null);
  const [toggleDischargeForm, setToggleDischargeForm] = useState(false);

  const [activeTab, setActiveTab] = useState("list");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const onBack = () => {
    setActiveTab("list");
  };

useEffect(() => {
  const filtered = allScalpData.filter((p) => {
    if (!p.date) return false;

    // Split date string like "10-11-2025 00:00"
    const [day, month, yearAndTime] = p.date.split("-");
    const [year] = yearAndTime.split(" "); // remove the time part

    // Construct a valid JS date
    const parsedDate = new Date(`${year}-${month}-${day}`); // YYYY-MM-DD format

    return isSameDay(parsedDate, currentDate);
  });

  setFilteredPatients(filtered);
}, [currentDate, loading]);
  

  const handlePrevDate = () => setCurrentDate((prev) => subDays(prev, 1));
  const handleNextDate = () => setCurrentDate((prev) => addDays(prev, 1));

  const searchedPatients = useMemo(() => {
    if (!searchQuery.trim()) return filteredPatients;

    const lowerQuery = searchQuery.toLowerCase();

    return filteredPatients.filter((p) => {
      const nameMatch = p.patient_name?.toLowerCase().includes(lowerQuery);
      const idMatch = p.id?.toString().includes(lowerQuery);
      const mobileMatch = p.mobile?.toString().includes(lowerQuery);
      return nameMatch || idMatch || mobileMatch;
    });
  }, [searchQuery, filteredPatients]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  if (loading) return <Loader />;
  if (activeTab === "add") return <ScalpForm onBack={onBack} />;

  return (
    <>
      {toggleDischargeForm && (
        <DischargeForm
          title="Discharge Scalp Patient"
          onClose={() => setToggleDischargeForm(false)}
          fields={[
            {
              label: "Patient ID",
              name: "patientId",
              type: "number",
              defaultValue: selectedData?.id,
              required: true,
              inputMode: "numeric",
            },
            {
              label: "Patient Name",
              name: "patientName",
              type: "text",
              defaultValue: selectedData?.patient_name || "",
              required: true,
            },
            {
              label: "Fees",
              name: "fees",
              type: "number",
              defaultValue: 0,
              placeholder: "Enter fees...",
              required: true,
            },
            {
              label: "Discharge Date & Time",
              name: "dischargeDateTime",
              type: "datetime-local",
              required: true,
            },
          ]}
          onSubmit={async (form) => {
            // Your custom logic for scalp discharge
            await updateScalpData(selectedData.id, {
              fees: form.fees,
              datetime_discharge: form.dischargeDateTime,
            });

            await updateBedStatus({
              id: selectedData?.bed_data?.id,
              data: { status: "vacant" },
            });

            setToggleDischargeForm(false);
          }}
        />
      )}
      <div className="p-4 h-[calc(100vh-120px)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Scalp Records</h2>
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
                  {allScalpData?.length}
                </span>
              </div>
            </div>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow transition-colors"
              onClick={() => {
                setActiveTab("add");
              }}
            >
              + Add Data
            </button>
          </div>

          {searchedPatients.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <p className="text-gray-500 text-lg">No patients found</p>
            </div>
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
                  {searchedPatients.map((patient, index) => (
                    <tr key={patient.id || index} className="hover:bg-gray-50">
                      <td className="px-4 py-3">{index + 1}</td>
                      <td className="px-4 py-3">
                        {patient.patient_name || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {patient.datetime_admission?.split(" ")[0] || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {patient.datetime_discharge?.split(" ")[0] || "Pending"}
                      </td>
                      <td className="px-4 py-3">{patient.age || "N/A"}</td>
                      <td className="px-4 py-3 capitalize">
                        {patient.gender || "N/A"}
                      </td>
                      <td className="px-4 py-3">{patient.mobile || "N/A"}</td>
                      <td className="px-4 py-3">{patient.fees || 0}</td>
                      <td className="px-4 py-3 flex justify-center items-center">
                        <button
                          className="bg-green-600 hover:bg-green-700 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                          onClick={() => {
                            setSelectedData(patient);
                            setToggleDischargeForm(true);
                          }}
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
    </>
  );
}

export default Scalp;
