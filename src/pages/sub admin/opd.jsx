import { useEffect, useState } from "react";
import { AiFillPrinter, AiOutlineSearch } from "react-icons/ai";
import { useOpdViewModel } from "../../viewmodels/sub admin/useOpdVM";
import Loader from "../../components/Loader";
import AddOpdForm from "../../components/subadmin/opd/AddOpdForm";
import ViewOpdDetails from "../../components/subadmin/opd/ViewOpdDetails";
import PrintPrescription from "../../components/subadmin/opd/PrintPrescription";
import PrintReceipt from "../../components/subadmin/opd/PrintReceipt";
import { format, addDays, subDays, isSameDay } from "date-fns";
import { FaMoneyBillWave } from "react-icons/fa";
import { LuNotepadText } from "react-icons/lu";
import VisitPad from "../../components/subadmin/opd/visitpad";

const Opd = () => {
  const {
    patients,
    error,
    isLoading,
    isError,
    todaysTotalCollection,
    monthlyCash,
    monthlyOnline,
    monthlyUPI,
  } = useOpdViewModel();
  const [activeView, setActiveView] = useState("list");
  const [selectedPatient, setSelectedPatient] = useState(null);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [filteredPatients, setFilteredPatients] = useState([]);

  const [dateFilteredPatients, setDateFilteredPatients] = useState([]);

  useEffect(() => {
    const filtered = patients.filter((p) =>
      isSameDay(new Date(p.date), currentDate)
    );
    setDateFilteredPatients(filtered);
    setFilteredPatients(filtered); // initial table display
  }, [patients, currentDate]);

  const handlePrevDate = () => setCurrentDate((prev) => subDays(prev, 1));
  const handleNextDate = () => setCurrentDate((prev) => addDays(prev, 1));

  const handleViewChange = (view, patient = null) => {
    setSelectedPatient(patient);
    setActiveView(view);
  };

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="p-4 text-red-600">Error loading OPD data: {error}</div>
    );

  // View switch logic
  if (activeView === "add")
    return (
      <AddOpdForm
        onBack={() => setActiveView("list")}
        isReadOnly={false}
        heading="Add OPD"
        showPatientInfo={true}
        reqType="createOpd"
      />
    );
  if (activeView === "view") {
    return (
      <ViewOpdDetails
        patient={selectedPatient}
        onBack={() => setActiveView("list")}
      />
    );
  }
  if (activeView === "prescription") {
    return (
      <PrintPrescription
        patient={selectedPatient}
        onBack={() => setActiveView("list")}
      />
    );
  }
  if (activeView === "receipt") {
    return (
      <PrintReceipt
        patient={selectedPatient}
        onBack={() => setActiveView("list")}
      />
    );
  }

  if (activeView === "visit") {
    return (
      <VisitPad
        patient={selectedPatient}
        onBack={() => setActiveView("list")}
      />
    );
  }

  const handleSearch = (query) => {
    const lowerQuery = query.toLowerCase();

    if (!query) {
      // If search input is cleared, reset to date-filtered list
      setFilteredPatients(dateFilteredPatients);
      return;
    }

    const searched = dateFilteredPatients.filter(
      (p) =>
        p.patient_name.toLowerCase().includes(lowerQuery) ||
        p.address.toLowerCase().includes(lowerQuery) ||
        p.sr_no.toLowerCase().includes(lowerQuery)
    );

    setFilteredPatients(searched);
  };

  return (
    <div className="p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-lg border border-green-300 shadow-md">
              <FaMoneyBillWave
                className="text-green-700 text-2xl"
                aria-hidden="true"
              />
              <span className="text-green-800 font-semibold">
                ₹ {todaysTotalCollection(filteredPatients).toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              onClick={() => handleViewChange("add")}
            >
              + Add OPD
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-300 rounded-lg p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-700 text-sm font-medium">
                    Cash (This Month)
                  </p>
                  <p className="text-2xl font-bold text-green-800 mt-1">
                    ₹ {monthlyCash.toFixed(2)}
                  </p>
                </div>
                <div className="bg-green-600 text-white p-4 rounded-full">
                  <FaMoneyBillWave className="text-2xl" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-300 rounded-lg p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-700 text-sm font-medium">
                    UPI (This Month)
                  </p>
                  <p className="text-2xl font-bold text-blue-800 mt-1">
                    ₹ {monthlyUPI.toFixed(2)}
                  </p>
                </div>
                <div className="bg-blue-600 text-white p-4 rounded-full">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12...Z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-300 rounded-lg p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-700 text-sm font-medium">
                    Online (This Month)
                  </p>
                  <p className="text-2xl font-bold text-purple-800 mt-1">
                    ₹ {monthlyOnline.toFixed(2)}
                  </p>
                </div>
                <div className="bg-purple-600 text-white p-4 rounded-full">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19 3H5c-1.1 0-2...Z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-300 rounded-lg p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-700 text-sm font-medium">
                    Total (This Month)
                  </p>
                  <p className="text-3xl font-extrabold text-indigo-800 mt-1">
                    ₹ {(monthlyCash + monthlyUPI + monthlyOnline).toFixed(2)}
                  </p>
                </div>
                <div className="bg-indigo-600 text-white p-4 rounded-full">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2...Z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search patients"
                placeholder="Search by Name, ID, or Address"
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-blue-500 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500 text-sm transition"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevDate}
                className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Previous
              </button>
              <input
                type="date"
                value={format(currentDate, "yyyy-MM-dd")}
                onChange={(e) => setCurrentDate(new Date(e.target.value))}
                className="px-3 py-1.5 border border-gray-300 rounded-md shadow-sm text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={handleNextDate}
                className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Next
              </button>
            </div>
            <div className="text-gray-700 text-sm sm:text-base font-medium">
              Total:{" "}
              <span className="text-blue-600 font-semibold">
                {patients?.length}
              </span>
            </div>
          </div>
        </div> */}

        <div className="space-y-4">
          {/* Top Row: Today's Collection + Add Button */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 bg-green-100 px-3 py-1.5 rounded-md text-sm font-semibold text-green-800 border border-green-300">
              <FaMoneyBillWave className="text-green-700" />
              <span>
                Today: ₹{todaysTotalCollection(filteredPatients).toFixed(0)}
              </span>
            </div>

            <button
              onClick={() => handleViewChange("add")}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md shadow-sm transition"
            >
              + Add OPD
            </button>
          </div>

          {/* Monthly Summary - Compact Cards */}
          <div className="grid grid-cols-3 gap-3 text-xs">
            {/* Cash */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
              <div className="text-green-700 font-medium">Cash</div>
              <div className="text-lg font-bold text-green-800">
                ₹{monthlyCash.toFixed(0)}
              </div>
            </div>

            {/* UPI */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
              <div className="text-blue-700 font-medium">UPI</div>
              <div className="text-lg font-bold text-blue-800">
                ₹{monthlyUPI.toFixed(0)}
              </div>
            </div>

            {/* Online */}
            {/* <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-center">
              <div className="text-purple-700 font-medium">Online</div>
              <div className="text-lg font-bold text-purple-800">
                ₹{monthlyOnline.toFixed(0)}
              </div>
            </div> */}

            {/* Total */}
            <div className="bg-indigo-50 border-2 border-indigo-300 rounded-lg p-3 text-center font-bold">
              <div className="text-indigo-700">Total</div>
              <div className="text-xl text-indigo-800">
                ₹{(monthlyCash + monthlyUPI + monthlyOnline).toFixed(0)}
              </div>
            </div>
          </div>

          {/* Search + Date + Count Row */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between text-sm">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search patient..."
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Date Navigator */}
            <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-md border">
              <button
                onClick={handlePrevDate}
                className="text-blue-600 hover:bg-blue-100 px-2 py-1 rounded"
              >
                Prev
              </button>
              <input
                type="date"
                value={format(currentDate, "yyyy-MM-dd")}
                onChange={(e) => setCurrentDate(new Date(e.target.value))}
                className="text-sm font-medium text-gray-700 bg-transparent border-none outline-none cursor-pointer"
              />
              <button
                onClick={handleNextDate}
                className="text-blue-600 hover:bg-blue-100 px-2 py-1 rounded"
              >
                Next
              </button>
            </div>

            {/* Total Patients */}
            <div className="text-gray-600 font-medium whitespace-nowrap">
              Total:{" "}
              <span className="text-blue-600 font-bold">
                {filteredPatients.length}
              </span>
            </div>
          </div>
        </div>

        {/* Table / Card View */}
        {filteredPatients.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <p className="text-gray-500 text-lg">No patients found</p>
          </div>
        ) : (
          <div className="h-[calc(100vh-220px)] overflow-y-auto rounded-lg border border-gray-200 shadow-sm">
            {/* Desktop Table */}
            <table className="hidden sm:table min-w-full divide-y divide-gray-200 text-sm">
              <thead className="sticky top-0 bg-white z-10 shadow-sm">
                <tr className="text-left text-gray-700 font-semibold">
                  <th className="px-4 py-3">Sr. No</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Admit Date</th>
                  <th className="px-4 py-3">Patient ID</th>
                  <th className="px-4 py-3">Age</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Total Fees</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPatients.map((patient, index) => (
                  <tr key={patient.id || index} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{index + 1}</td>
                    <td
                      className="px-4 py-3 max-w-[150px] truncate"
                      title={patient.patient_name}
                    >
                      {patient.patient_name || "N/A"}
                    </td>

                    <td className="px-4 py-3">{patient.address || "N/A"}</td>
                    <td className="px-4 py-3 truncate">
                      {patient.date?.split(" ")[0] || "N/A"}
                    </td>
                    <td className="px-4 py-3">{patient.sr_no || "N/A"}</td>
                    <td className="px-4 py-3">{patient.age || "N/A"}</td>
                    <td className="px-4 py-3">{patient.gender || "N/A"}</td>
                    <td className="px-4 py-3">
                      {patient.total_amount || "N/A"}
                    </td>
                    <td className="px-4 py-3 flex gap-2 justify-center flex-nowrap">
                      <button
                        className="bg-green-600 hover:bg-green-700 text-white cursor-pointer px-3 py-1 rounded-md text-[12px] whitespace-nowrap flex-shrink-0"
                        onClick={() => handleViewChange("view", patient)}
                      >
                        Update OPD
                      </button>
                      <button
                        className="bg-yellow-500 hover:bg-yellow-600 text-white cursor-pointer px-3 py-1 rounded-md text-[12px] whitespace-nowrap flex-shrink-0"
                        onClick={() => handleViewChange("receipt", patient)}
                      >
                        <AiFillPrinter className="inline-block text-xl mr-1" />
                        Receipt
                      </button>
                      <button
                        className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer px-3 py-1 rounded-md text-[12px] whitespace-nowrap flex-shrink-0"
                        onClick={() =>
                          handleViewChange("prescription", patient)
                        }
                      >
                        <AiFillPrinter className="inline-block text-xl mr-1" />
                        Prescription
                      </button>
                      <button
                        className="bg-pink-600 hover:bg-pink-700 text-white cursor-pointer px-3 py-1 rounded-md text-[12px] whitespace-nowrap flex-shrink-0"
                        onClick={() => handleViewChange("visit", patient)}
                      >
                        <LuNotepadText className="inline-block text-xl mr-1" />
                        Visit pad
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Card View */}
            <div className="sm:hidden space-y-4 p-4">
              {filteredPatients.map((patient, index) => (
                <div
                  key={patient.id || index}
                  className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 space-y-2"
                >
                  <div className="flex justify-between text-sm text-gray-600">
                    <span className="font-semibold">Sr: {index + 1}</span>
                    <span>{patient.date || "N/A"}</span>
                  </div>
                  <p className="font-bold text-gray-800">
                    {patient.patient_name || "N/A"}
                  </p>
                  <p className="text-gray-600">{patient.address || "N/A"}</p>
                  <p className="text-gray-600">ID: {patient.sr_no || "N/A"}</p>
                  <p className="text-gray-600">
                    Age/Gender: {patient.age || "N/A"} /{" "}
                    {patient.gender || "N/A"}
                  </p>
                  <p className="text-gray-600">
                    Total Fees: {patient.total_amount || "N/A"}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                      onClick={() => handleViewChange("view", patient)}
                    >
                      Update OPD
                    </button>
                    <button
                      className="bg-yellow-500 hover:bg-yellow-600 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                      onClick={() => handleViewChange("receipt", patient)}
                    >
                      <AiFillPrinter className="inline-block text-xl mr-1" />
                      Print Receipt
                    </button>
                    <button
                      className="bg-blue-600 hover:bg-blue-700 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                      onClick={() => handleViewChange("prescription", patient)}
                    >
                      <AiFillPrinter className="inline-block text-xl mr-1" />
                      Prescription
                    </button>
                    <button
                      className="bg-pink-600 hover:bg-pink-700 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                      onClick={() => handleViewChange("visit", patient)}
                    >
                      <LuNotepadText className="inline-block text-xl mr-1" />
                      Visit pad
                    </button>{" "}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Opd;
