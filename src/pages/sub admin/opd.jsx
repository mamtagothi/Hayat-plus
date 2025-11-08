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
  const { patients, error, isLoading, isError, todaysTotalCollection } =
    useOpdViewModel();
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
        {/* Header Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          {/* Total Collection */}
          <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-lg border border-green-300 shadow-sm">
            <FaMoneyBillWave className="text-green-700 text-2xl" />
            <span className="text-green-800 font-semibold">
              ₹ {todaysTotalCollection(filteredPatients).toFixed(2)}
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-80">
            <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg" />
            <input
              type="text"
              placeholder="Search by Name, ID, or Address"
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border placeholder:text-blue-700 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
            />
          </div>

          {/* Date Filter + Total */}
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
              Total:{" "}
              <span className="text-blue-600 font-semibold">
                {patients?.length}
              </span>
            </div>
          </div>

          {/* Add Button */}
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow transition-colors"
            onClick={() => handleViewChange("add")}
          >
            + Add OPD
          </button>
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
