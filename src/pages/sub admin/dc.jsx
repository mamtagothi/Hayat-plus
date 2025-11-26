import {
  FiEye,
  FiEdit,
  FiTrash2,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { format, addDays, subDays } from "date-fns";
import { useState, useMemo } from "react";
import useDischargeIpdVM from "../../viewmodels/sub admin/useDischargeIpdVM";
import { useDispatch } from "react-redux";
import { deleteDischarge } from "../../models/sub admin/ipd slice/dischargeSlice.js";
import DischargeCertificate from "../../components/subadmin/ipd/discharge certificate/dischargeCertificate.jsx";
import Loader from "../../components/Loader.jsx";

const Dc = () => {
  const dispatch = useDispatch();
  const { allDischargeIpdData, isLoading } = useDischargeIpdVM();

  const [activeView, setActiveView] = useState("list"); // "list" | "view" | "update"
  const [selectedDischarge, setSelectedDischarge] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentDate, setCurrentDate] = useState(new Date());

  // Date navigation
  const handlePrevDate = () => setCurrentDate((prev) => subDays(prev, 1));
  const handleNextDate = () => setCurrentDate((prev) => addDays(prev, 1));

  // Filter by selected date (discharge date)
  const filteredByDate = useMemo(() => {
    if (!allDischargeIpdData) return [];
    return allDischargeIpdData.filter((d) => {
      const dischargeDate = d.datetime_discharge?.split(" ")[0];
      return (
        dischargeDate &&
        format(new Date(dischargeDate), "yyyy-MM-dd") ===
          format(currentDate, "yyyy-MM-dd")
      );
    });
  }, [allDischargeIpdData, currentDate]);

  // Search filter
  const searchedData = useMemo(() => {
    if (!searchQuery.trim()) return filteredByDate;

    const query = searchQuery.toLowerCase();
    return filteredByDate.filter((d) => {
      return (
        d.patient_name?.toLowerCase().includes(query) ||
        d.mobile?.includes(query) ||
        d.sr_no?.includes(query) ||
        d.id?.toString().includes(query)
      );
    });
  }, [searchQuery, filteredByDate]);

  const handleDelete = (id, patientName) => {
    if (
      window.confirm(
        `Are you sure you want to delete discharge record of ${patientName}?`
      )
    ) {
      dispatch(deleteDischarge(id)).then(() => {
        alert("Discharge record deleted successfully!");
      });
    }
  };

  const onBack = () => {
    setActiveView("list");
    setSelectedDischarge(null);
  };

  // Loading state
  if (isLoading) return <Loader />;

  // Active Views
  if (activeView === "view" || activeView === "update") {
    // Find full patient data from IPD if needed (optional)
    const patientForForm = {
      id: selectedDischarge.ipd_data,
      patient_name: selectedDischarge.patient_name,
      age: selectedDischarge.age,
      gender: selectedDischarge.gender === "M" ? "Male" : "Female",
      address: selectedDischarge.address,
      mobile: selectedDischarge.mobile,
      datetime_admission: selectedDischarge.datetime_admission,
      bed_data: selectedDischarge.bed_data,
      doctor_data: selectedDischarge.doctor_data,
      sr_no: selectedDischarge.sr_no,
    };

    return (
      <DischargeCertificate
        patient={patientForForm}
        dischargeData={selectedDischarge}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Discharged Patients (DC)
          </h2>

          {/* Search */}
          <div className="relative w-full sm:w-80">
            <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg" />
            <input
              type="text"
              placeholder="Search by name, mobile, SR No..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
            />
          </div>

          {/* Date Controls */}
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

          {/* Total Count */}
          <div className="text-gray-700 text-sm font-medium">
            Total Discharged:{" "}
            <span className="text-green-600 font-bold">
              {allDischargeIpdData?.length || 0}
            </span>
          </div>
        </div>

        {/* Table */}
        {searchedData.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <p className="text-gray-500 text-lg">
              No discharged patients found for this date
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr className="text-left text-gray-700">
                  <th className="px-4 py-3 text-center">Sr. No</th>
                  <th className="px-4 py-3 text-center">Name</th>
                  <th className="px-4 py-3 text-center">Mobile</th>
                  <th className="px-4 py-3 text-center">Age / Gender</th>
                  <th className="px-4 py-3 text-center">Bed Details</th>
                  <th className="px-4 py-3 text-center">Admit Date</th>
                  <th className="px-4 py-3 text-center">Discharge Date</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {searchedData.map((dc, index) => (
                  <tr key={dc.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-center">{index + 1}</td>
                    <td className="px-4 py-3 font-medium">{dc.patient_name}</td>
                    <td className="px-4 py-3">{dc.mobile}</td>
                    <td className="px-4 py-3 text-center">
                      {dc.age} / {dc.gender === "M" ? "Male" : "Female"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {dc.bed_data?.name} - {dc.bed_data?.bed_number}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {dc.datetime_admission?.split(" ")[0]}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {dc.datetime_discharge?.split(" ")[0]}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        {/* View */}
                        <button
                          onClick={() => {
                            setSelectedDischarge(dc);
                            setActiveView("view");
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition"
                          title="View Details"
                        >
                          <FiEye size={16} />
                        </button>

                        {/* Update */}
                        <button
                          onClick={() => {
                            setSelectedDischarge(dc);
                            setActiveView("update");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-md transition"
                          title="Update"
                        >
                          <FiEdit size={16} />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(dc.id, dc.patient_name)}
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

export default Dc;
