import { useState, useMemo } from "react";
import Loader from "../../components/Loader.jsx";
import useIpdVM from "../../viewmodels/sub admin/useIpdVM.js";
import { useOpdViewModel } from "../../viewmodels/sub admin/useOpdVM.js";
import useScalpVM from "../../viewmodels/sub admin/useScalpVM.js";
import useFcVM from "../../viewmodels/sub admin/useFcVM.js";
import useDischargeIpdVM from "../../viewmodels/sub admin/useDischargeIpdVM.js";

export default function Patient() {
  const [filter, setFilter] = useState("all");

  const { patients: ipdPatients, loading: ipdLoading } = useIpdVM();
  const { patients: opdPatients, isLoading: opdLoading } = useOpdViewModel();
  const { allScalpData: scalpPatients, loading: scalpLoading } = useScalpVM();
  const { allPatient: fcPatients, isLoading: fcLoading } = useFcVM();
  const { allDischargeIpdData: dischargePatients, isLoading: dischargeLoading } = useDischargeIpdVM();

  // Combine all patients with section label
  const allPatients = useMemo(() => {
    const ipd = (ipdPatients || []).map((p) => ({
      id: p.id,
      name: p.patient_name?.trim() || "N/A",
      age: p.age || "N/A",
      gender: p.gender || "N/A",
      mobile: p.mobile || p.mobile_no || "N/A",
      admissionDate: p.datetime_admission || p.date || "N/A",
      section: "IPD",
    }));

    const opd = (opdPatients || []).map((p) => ({
      id: p.id,
      name: p.patient_name?.trim() || "N/A",
      age: p.age || "N/A",
      gender: p.gender || "N/A",
      mobile: p.mobile_no || "N/A",
      admissionDate: p.date || "N/A",
      section: "OPD",
    }));

    const scalp = (scalpPatients || []).map((p) => ({
      id: p.id,
      name: p.patient_name?.trim() || "N/A",
      age: p.age || "N/A",
      gender: p.gender || "N/A",
      mobile: p.mobile || "N/A",
      admissionDate: p.datetime_admission || p.date || "N/A",
      section: "SCALP",
    }));

    const fc = (fcPatients || []).map((p) => ({
      id: p.id,
      name: p.patient_name?.trim() || "N/A",
      age: p.age || "N/A",
      gender: p.gender || "N/A",
      mobile: p.mobile_no || "N/A",
      admissionDate: p.date || "N/A", // FC has "date" field
      section: "FC",
    }));

    const discharged = (dischargePatients || []).map((p) => ({
      id: p.id,
      name: p.patient_name?.trim() || "N/A",
      age: p.age || "N/A",
      gender: p.gender === "M" ? "Male" : p.gender === "F" ? "Female" : p.gender || "N/A",
      mobile: p.mobile || "N/A",
      admissionDate: p.datetime_discharge || p.date || "N/A", // Use discharge date
      section: "DISCHARGED",
    }));

    return [...ipd, ...opd, ...scalp, ...fc, ...discharged];
  }, [ipdPatients, opdPatients, scalpPatients, fcPatients, dischargePatients]);

  // Filter patients based on section
  const filteredPatients = useMemo(() => {
    if (filter === "all") return allPatients;
    const upperFilter = filter.toUpperCase();
    return allPatients.filter((p) => p.section === upperFilter);
  }, [allPatients, filter]);

  // Count by section
  const counts = useMemo(() => {
    const ipdCount = (ipdPatients || []).length;
    const opdCount = (opdPatients || []).length;
    const scalpCount = (scalpPatients || []).length;
    const fcCount = (fcPatients || []).length;
    const dischargedCount = (dischargePatients || []).length;

    return {
      all: ipdCount + opdCount + scalpCount + fcCount + dischargedCount,
      IPD: ipdCount,
      OPD: opdCount,
      SCALP: scalpCount,
      FC: fcCount,
      DISCHARGED: dischargedCount,
    };
  }, [ipdPatients, opdPatients, scalpPatients, fcPatients, dischargePatients]);

  // Loading state
  if (ipdLoading || opdLoading || scalpLoading || fcLoading || dischargeLoading) {
    return <Loader />;
  }

  const filterOptions = [
    { key: "all", label: "All" },
    { key: "IPD", label: "IPD" },
    { key: "OPD", label: "OPD" },
    { key: "SCALP", label: "Scalp" },
    { key: "FC", label: "Fitness Certificate" },
    { key: "DISCHARGED", label: "Discharged" },
  ];

  const getSectionColor = (section) => {
    switch (section) {
      case "IPD": return "bg-red-500";
      case "OPD": return "bg-green-500";
      case "SCALP": return "bg-purple-500";
      case "FC": return "bg-blue-500";
      case "DISCHARGED": return "bg-gray-600";
      default: return "bg-gray-400";
    }
  };

  return (
    <div className="p-4">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-gray-100 border-b border-gray-200 p-4 mb-6 rounded-t-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-800">
            Patient Management
          </h1>
          <div className="flex flex-wrap gap-2">
            {filterOptions.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer shadow-sm whitespace-nowrap ${
                  filter === key
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                }`}
              >
                {label} ({counts[key.toUpperCase()] || 0})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200">
        {filteredPatients.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No patients found for the selected filter.
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Sr. No</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Name</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Age</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Sex</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">
                  {filter === "DISCHARGED" ? "Discharge Date" : "Date"}
                </th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Mobile No</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Section</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.map((patient, index) => (
                <tr
                  key={`${patient.section}-${patient.id}`}
                  className="hover:bg-blue-50 transition-colors duration-150"
                >
                  <td className="px-4 py-3 text-center text-gray-600">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-900 capitalize">
                    {patient.name.toLowerCase()}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-700">{patient.age}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        patient.gender?.toLowerCase() === "male"
                          ? "bg-blue-100 text-blue-800"
                          : patient.gender?.toLowerCase() === "female"
                          ? "bg-pink-100 text-pink-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {patient.gender?.charAt(0).toUpperCase() + patient.gender?.slice(1).toLowerCase() || "N/A"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-700 text-sm">
                    {patient.admissionDate?.split(" ")[0] || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-700 font-mono">
                    {patient.mobile}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-bold rounded-full text-white ${getSectionColor(
                        patient.section
                      )}`}
                    >
                      {patient.section === "FC" ? "FC" : 
                       patient.section === "DISCHARGED" ? "Discharged" : 
                       patient.section}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Mobile Card View */}
      <div className="block md:hidden mt-6 space-y-4">
        {filteredPatients.map((patient, index) => (
          <div key={`${patient.section}-${patient.id}`} className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-900 capitalize">
                {index + 1}. {patient.name.toLowerCase()}
              </h3>
              <span className={`px-2 py-1 text-xs font-bold rounded-full text-white ${getSectionColor(patient.section)}`}>
                {patient.section === "FC" ? "FC" : 
                 patient.section === "DISCHARGED" ? "Discharged" : 
                 patient.section}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
              <div><strong>Age:</strong> {patient.age}</div>
              <div><strong>Sex:</strong> {patient.gender}</div>
              <div><strong>Date:</strong> {patient.admissionDate?.split(" ")[0]}</div>
              <div><strong>Mobile:</strong> {patient.mobile}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}