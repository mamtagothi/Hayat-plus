import { useEffect, useState } from "react";
import { AiFillPrinter, AiOutlineSearch } from "react-icons/ai";
import { useOpdViewModel } from "../../viewmodels/sub admin/useOpdVM";
import Loader from "../../components/Loader";
import AddOpdForm from "../../components/subadmin/opd/AddOpdForm";
import ViewOpdDetails from "../../components/subadmin/opd/ViewOpdDetails";
import PrintPrescription from "../../components/subadmin/opd/PrintPrescription";
import PrintReceipt from "../../components/subadmin/opd/PrintReceipt";
import { format, addDays, subDays, isSameDay } from "date-fns";

const Opd = () => {
  const { patients, error, isLoading, isError } = useOpdViewModel();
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
      <AddOpdForm onBack={() => setActiveView("list")} isReadOnly={false} />
    );
  if (activeView === "view")
    return (
      <ViewOpdDetails
        patient={selectedPatient}
        onBack={() => setActiveView("list")}
      />
    );
  if (activeView === "prescription")
    return (
      <PrintPrescription
        patient={selectedPatient}
        onBack={() => setActiveView("list")}
      />
    );
  if (activeView === "receipt")
    return (
      <PrintReceipt
        patient={selectedPatient}
        onBack={() => setActiveView("list")}
      />
    );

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
    // <div className="p-4">
    //   <div className="max-w-7xl mx-auto">
    //     <div className="flex justify-between items-center mb-4">
    //       <h4 className="text-xl font-bold text-gray-800">Patient Records</h4>
    //       <div className="relative w-full sm:w-80">
    //         <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg" />
    //         <input
    //           type="text"
    //           placeholder="Search by Name, ID, or Address"
    //           onChange={(e) => handleSearch(e.target.value)}
    //           className="w-full pl-10 pr-4 py-3 border placeholder:text-blue-700 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
    //         />
    //       </div>
    //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
    //         <div className="flex flex-wrap items-center gap-3">
    //           <button
    //             onClick={handlePrevDate}
    //             className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
    //           >
    //             Previous
    //           </button>
    //           <input
    //             type="date"
    //             value={format(currentDate, "yyyy-MM-dd")}
    //             onChange={(e) => setCurrentDate(new Date(e.target.value))}
    //             className="px-3 py-1.5 border border-gray-300 rounded-md shadow-sm text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
    //           />
    //           <button
    //             onClick={handleNextDate}
    //             className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
    //           >
    //             Next
    //           </button>
    //         </div>

    //         <div className="text-gray-700 text-sm sm:text-base font-medium">
    //           Total Patients:{" "}
    //           <span className="text-blue-600 font-semibold">
    //             {patients?.length}
    //           </span>
    //         </div>
    //       </div>

    //       <button
    //         className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow"
    //         onClick={() => handleViewChange("add")}
    //       >
    //         + Add Data
    //       </button>
    //     </div>
    //     {filteredPatients.length === 0 ? (
    //       <div className="bg-gray-50 rounded-lg p-8 text-center">
    //         <p className="text-gray-500 text-lg">No patients found</p>
    //       </div>
    //     ) : (
    //       // Scrollable table wrapper
    //       <div className="h-[calc(100vh-220px)] overflow-y-auto rounded-lg border border-gray-200 shadow-sm">
    //         <table className="min-w-full divide-y divide-gray-200 text-sm">
    //           <thead className="sticky top-0 bg-white z-10 shadow-sm">
    //             <tr className="text-left text-gray-700 font-semibold">
    //               <th className="px-4 py-3">Sr. No</th>
    //               <th className="px-4 py-3">Name</th>
    //               <th className="px-4 py-3">Address</th>
    //               <th className="px-4 py-3">Admit Date</th>
    //               <th className="px-4 py-3">Patient ID</th>
    //               <th className="px-4 py-3">Age</th>
    //               <th className="px-4 py-3">Gender</th>
    //               <th className="px-4 py-3">Total Fees</th>
    //               <th className="px-4 py-3 text-center">Actions</th>
    //             </tr>
    //           </thead>
    //           <tbody className="bg-white divide-y divide-gray-200">
    //             {filteredPatients.map((patient, index) => (
    //               <tr key={patient.id || index} className="hover:bg-gray-50">
    //                 <td className="px-4 py-3">{index + 1}</td>
    //                 <td className="px-4 py-3">
    //                   {(patient.patient_name &&
    //                     patient.patient_name
    //                       .split(" ")
    //                       .map(
    //                         (word) =>
    //                           word.charAt(0).toUpperCase() +
    //                           word.slice(1).toLowerCase()
    //                       )
    //                       .join(" ")) ||
    //                     "N/A"}
    //                 </td>
    //                 <td className="px-4 py-3">{patient.address || "N/A"}</td>
    //                 <td className="px-4 py-3">
    //                   {patient.date?.replace("T", " ") || "N/A"}
    //                 </td>
    //                 <td className="px-4 py-3">{patient.sr_no || "N/A"}</td>
    //                 <td className="px-4 py-3">{patient.age || "N/A"}</td>
    //                 <td className="px-4 py-3">{patient.gender || "N/A"}</td>
    //                 <td className="px-4 py-3">
    //                   {patient.total_amount || "N/A"}
    //                 </td>
    //                 <td className="px-4 py-3 flex flex-col sm:flex-row gap-2 justify-center items-center">
    //                   <button
    //                     className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
    //                     onClick={() => handleViewChange("view", patient)}
    //                   >
    //                     Update OPD
    //                   </button>
    //                   <button
    //                     className="bg-yellow-500 hover:bg-yellow-600 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
    //                     onClick={() => handleViewChange("receipt", patient)}
    //                   >
    //                     <AiFillPrinter className="inline-block text-xl mr-1" />
    //                     Print Receipt
    //                   </button>
    //                   <button
    //                     className="bg-blue-600 hover:bg-blue-700 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
    //                     onClick={() =>
    //                       handleViewChange("prescription", patient)
    //                     }
    //                   >
    //                     <AiFillPrinter className="inline-block text-xl mr-1" />
    //                     Prescription
    //                   </button>
    //                 </td>
    //               </tr>
    //             ))}
    //           </tbody>
    //         </table>
    //       </div>
    //     )}
    //   </div>
    // </div>

    <div className="p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header Controls */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h4 className="text-xl font-bold text-gray-800">Patient Records</h4>

          {/* Search Bar */}
          <div className="relative w-full sm:w-80">
            <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg" />
            <input
              type="text"
              placeholder="Search by Name, ID, or Address"
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border placeholder:text-blue-700 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
            />
          </div>

          {/* Date Filters */}
          <div className="flex flex-wrap items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
            <button
              onClick={handlePrevDate}
              className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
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
              className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
            >
              Next
            </button>
            <span className="text-gray-700 text-sm font-medium">
              Total:{" "}
              <span className="text-blue-600 font-semibold">
                {patients?.length}
              </span>
            </span>
          </div>

          {/* Add Button */}
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow w-full sm:w-auto"
            onClick={() => handleViewChange("add")}
          >
            + Add Data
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
                    <td className="px-4 py-3">
                      {patient.patient_name || "N/A"}
                    </td>
                    <td className="px-4 py-3">{patient.address || "N/A"}</td>
                    <td className="px-4 py-3">{patient.date || "N/A"}</td>
                    <td className="px-4 py-3">{patient.sr_no || "N/A"}</td>
                    <td className="px-4 py-3">{patient.age || "N/A"}</td>
                    <td className="px-4 py-3">{patient.gender || "N/A"}</td>
                    <td className="px-4 py-3">
                      {patient.total_amount || "N/A"}
                    </td>
                    <td className="px-4 py-3 flex gap-2 justify-center flex-wrap">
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
                        onClick={() =>
                          handleViewChange("prescription", patient)
                        }
                      >
                        <AiFillPrinter className="inline-block text-xl mr-1" />
                        Prescription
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
