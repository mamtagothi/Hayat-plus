import {
  FiEdit,
  FiTrash2,
  FiArrowRightCircle,
  FiRepeat,
  FiClipboard,
  FiEye,
} from "react-icons/fi";
import Loader from "../../components/Loader.jsx";
import useIpdVM from "../../viewmodels/sub admin/useIpdVM.js";
import { useEffect, useMemo, useState } from "react";
import AddIpdForm from "../../components/subadmin/ipd/AddIpdForm.jsx";
import UpdateIpdForm from "../../components/subadmin/ipd/form compo to update ipd/updateIpdForm.jsx";
import SwitchForm from "../../components/subadmin/ipd/swtich form/swtichForm.jsx";
import DischargeForm from "../../components/subadmin/ipd/discharge form/discharge.jsx";
import useBedVM from "../../viewmodels/sub admin/useBedVM.js";
import { addDays, format, isSameDay, subDays } from "date-fns";
import { AiFillPrinter, AiOutlineSearch } from "react-icons/ai";
import ViewDetails from "../../components/subadmin/ipd/view patient details/viewDetails.jsx";
import PrintReceipt from "../../components/subadmin/opd/PrintReceipt.jsx";

const Ipd = () => {
  const {
    patients,
    loading,
    error,
    handleDelete,
    clearFormData,
    updateIpdData,
  } = useIpdVM();
  const { updateBedStatus } = useBedVM();
  const [activeView, setActiveView] = useState("list");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [toggleSwitchBed, setToggleSwitchBed] = useState(false);
  const [toggleDischargeForm, setToggleDischargeForm] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [filteredPatients, setFilteredPatients] = useState([]);

  const onBack = () => {
    setActiveView("list");
    clearFormData();
  };
  const demoPatientData = {
  id: 1012,
  patient_name: "Ravi Kumar",
  age: 34,
  gender: "Male",
  date: "2025-08-08",
  mobile_no: "9876543210",
  address: "123, M.G. Road, Lucknow, UP",
  total_amount: 1550,
  payment_mode: "UPI",
  doctor_data: {
    doctor_name: "Dr. Neha Sharma"
  },
  service_id: [
    {
      service_name: "General Consultation",
      service_price: 500
    },
    {
      service_name: "Blood Test",
      service_price: 350
    },
    {
      service_name: "X-Ray Chest",
      service_price: 700
    }
  ]
};


  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const filtered = patients.filter((p) =>
      isSameDay(new Date(p.date), currentDate)
    );
    setFilteredPatients(filtered); // initial table display
  }, [currentDate]);

  const handlePrevDate = () => setCurrentDate((prev) => subDays(prev, 1));
  const handleNextDate = () => setCurrentDate((prev) => addDays(prev, 1));

  // Filter by search query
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
  if (error)
    return <div className="p-4 text-red-600">Error loading IPD data.</div>;

  if (activeView === "add")
    return <AddIpdForm onBack={onBack} heading="Add IPD" />;
  if (activeView === "update")
    return <UpdateIpdForm patient={selectedPatient} onBack={onBack} />;

  if (activeView === "view")
    return <ViewDetails patient={selectedPatient} onBack={onBack} />;

  if(activeView === "bill") return <PrintReceipt patient={demoPatientData} onBack={onBack}/>

  return (
    <>
      {toggleDischargeForm && (
        <DischargeForm
          title="Discharge Patient"
          onClose={() => setToggleDischargeForm(false)}
          fields={[
            {
              label: "Patient ID",
              name: "patientId",
              type: "number",
              defaultValue: selectedPatient?.id,
              required: true,
              inputMode: "numeric",
            },
            {
              label: "Discharge Date & Time",
              name: "dischargeDateTime",
              type: "datetime-local",
              required: true,
            },
            {
              label: "Discharge Note",
              name: "dischargeNote",
              type: "text",
              placeholder: "Enter discharge notes...",
              required: true,
            },
          ]}
          onSubmit={async (form) => {
            if (Number(form.patientId) !== selectedPatient.id) {
              alert("Incorrect Patient ID!");
              return;
            }

            await updateIpdData({
              id: selectedPatient.id,
              data: {
                datetime_discharge: form.dischargeDateTime,
                dd_note: form.dischargeNote,
              },
            });

            await updateBedStatus({
              id: selectedPatient.bed_data.id,
              data: { status: "vacant" },
            });

            setToggleDischargeForm(false);
          }}
        />
      )}
      {/* {toggleDischargeForm && <DischargeForm patient={selectedPatient} setToggleDischargeForm={setToggleDischargeForm}/>} */}
      {toggleSwitchBed && (
        <SwitchForm
          onBack={onBack}
          patient={selectedPatient}
          setToggleSwitchBed={setToggleSwitchBed}
        />
      )}
      <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              IPD Patient Records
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
                  {patients?.length}
                </span>
              </div>
            </div>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow transition-colors"
              onClick={() => {
                setActiveView("add");
                clearFormData();
              }}
            >
              + Add IPD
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
                    <th className="px-4 py-3 text-center">Patient ID</th>
                    <th className="px-4 py-3 text-center">Ward</th>
                    <th className="px-4 py-3 text-center">Name</th>
                    <th className="px-4 py-3 text-center">Admit Date</th>
                    <th className="px-4 py-3 text-center">Discharge Date</th>
                    <th className="px-4 py-3 text-center">Status</th>
                    <th className="px-4 py-3 text-center">Mobile</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {searchedPatients.map((patient, index) => (
                    <tr key={patient.id || index} className="hover:bg-gray-50">
                      <td className="px-4 py-3">{index + 1}</td>
                      <td className="px-4 py-3">{patient.id || "N/A"}</td>
                      <td className="px-4 py-3">
                        {patient.bed_data?.name || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {(patient.patient_name &&
                          patient.patient_name
                            .split(" ")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() +
                                word.slice(1).toLowerCase()
                            )
                            .join(" ")) ||
                          "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {patient.datetime_admission?.split(" ")[0] || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {patient.datetime_discharge?.split(" ")[0] || "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            patient.discharge_condition
                              ? "bg-green-100 text-green-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {patient.discharge_condition || "Admitted"}
                        </span>
                      </td>
                      <td className="px-4 py-3">{patient.mobile || "N/A"}</td>

                      <td className="px-4 py-3">
                        <div className="flex justify-center items-center space-x-1 flex-nowrap">
                          {/* <button
                            className="bg-green-600 hover:bg-green-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                            title="Discharged"
                            onClick={() => {
                              setToggleDischargeForm(true);
                              setSelectedPatient(patient);
                            }}
                          >
                            <FiArrowRightCircle className="text-sm" />
                            <span className="hidden sm:inline">Discharged</span>
                          </button> */}
                          <button
                            className="bg-yellow-500 hover:bg-yellow-600 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                            title="Switch Bed"
                            onClick={() => {
                              setToggleSwitchBed(true);
                              setSelectedPatient(patient);
                            }}
                          >
                            <FiRepeat className="text-sm" />
                            <span className="hidden sm:inline">Switch</span>
                          </button>
                          <button
                            className="bg-indigo-600 hover:bg-indigo-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                            title="Update"
                            onClick={() => {
                              setActiveView("update");
                              setSelectedPatient(patient);
                            }}
                          >
                            <FiEdit className="text-sm" />
                            <span className="hidden sm:inline">Update</span>
                          </button>
                          <button
                            className="bg-blue-500 hover:bg-blue-600 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                            title="View"
                            onClick={() => {
                              setActiveView("view");
                              setSelectedPatient(patient);
                            }}
                          >
                            <FiEye className="text-sm" />
                            <span className="hidden sm:inline">View</span>
                          </button>
                          <button
                            className="bg-green-600 hover:bg-green-700 flex items-center text-white px-3 py-1 rounded-md text-[12px] whitespace-nowrap"
                            onClick={() => {setActiveView("bill"); selectedPatient(patient)}}
                          >
                            <AiFillPrinter className="inline-block text-xl mr-1" />
                            Print Receipt
                          </button>
                          <button
                            className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                            title="Delete"
                            onClick={() => {
                              handleDelete(patient.id);
                              updateBedStatus({
                                id: patient.bed_data.id,
                                data: { status: "vacant" },
                              });
                            }}
                          >
                            <FiTrash2 className="text-sm" />
                            <span className="hidden sm:inline">Delete</span>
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
    </>
  );
};

export default Ipd;
