import { useState } from "react";
import { AiFillPrinter } from "react-icons/ai";
import { useOpdViewModel } from "../../viewmodels/sub admin/useOpdVM";
import Loader from "../../components/Loader";
import AddOpdForm from "../../components/subadmin/opd/AddOpdForm";
import ViewOpdDetails from "../../components/subadmin/opd/ViewOpdDetails";
import PrintPrescription from "../../components/subadmin/opd/PrintPrescription";
import PrintReceipt from "../../components/subadmin/opd/PrintReceipt";

const Opd = () => {
  const { patients, error, isLoading, isError } = useOpdViewModel();
  const [activeView, setActiveView] = useState("list"); // 'list', 'add', 'view', 'prescription', 'receipt'
  const [selectedPatient, setSelectedPatient] = useState(null);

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

  // Main OPD list view
  return (
    <div className="p-4 h-[calc(100vh-120px)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-2xl font-bold text-gray-800">Patient Records</h4>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow"
            onClick={() => handleViewChange("add")}
          >
            + Add Data
          </button>
        </div>

        {patients.length === 0 ? (
          <p className="text-gray-500">No patients found.</p>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-white">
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
                {patients.map((patient, index) => (
                  <tr key={patient.id || index} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3">
                      {patient.patient_name || "N/A"}
                    </td>
                    <td className="px-4 py-3">{patient.address || "N/A"}</td>
                    <td className="px-4 py-3">
                      {patient.date?.split(/[T ]/)[0] || "N/A"}
                    </td>
                    <td className="px-4 py-3">{patient.sr_no || "N/A"}</td>
                    <td className="px-4 py-3">{patient.age || "N/A"}</td>
                    <td className="px-4 py-3">{patient.gender || "N/A"}</td>
                    <td className="px-4 py-3">
                      {patient.total_amount || "N/A"}
                    </td>
                    <td className="px-4 py-3 flex flex-col sm:flex-row gap-2 justify-center items-center">
                      <button
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                        onClick={() => handleViewChange("view", patient)}
                      >
                        View OPD
                      </button>
                      <button
                        className="bg-yellow-500 hover:bg-yellow-600 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                        onClick={() =>
                          handleViewChange("prescription", patient)
                        }
                      >
                        <AiFillPrinter className="inline-block text-xl mr-1" />{" "}
                        Prescription
                      </button>
                      <button
                        className="bg-indigo-600 hover:bg-indigo-700 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                        onClick={() => handleViewChange("receipt", patient)}
                      >
                        <AiFillPrinter className="inline-block text-xl mr-1" />{" "}
                        Print Receipt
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
};

export default Opd;
