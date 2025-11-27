import {
  FiEdit,
  FiTrash2,
  FiArrowRightCircle,
  FiRepeat,
  FiClipboard,
  FiEye,
  FiMoreVertical,
} from "react-icons/fi";
import Loader from "../../components/Loader.jsx";
import useIpdVM from "../../viewmodels/sub admin/useIpdVM.js";
import { useEffect, useMemo, useState } from "react";
import AddIpdForm from "../../components/subadmin/ipd/update/AddIpdForm.jsx";
import UpdateIpdForm from "../../components/subadmin/ipd/form compo to update ipd/updateIpdForm.jsx";
import SwitchForm from "../../components/subadmin/ipd/swtich form/swtichForm.jsx";
import DischargeForm from "../../components/subadmin/ipd/discharge form/discharge.jsx";
import useBedVM from "../../viewmodels/sub admin/useBedVM.js";
import { addDays, format, isSameDay, subDays } from "date-fns";
import { AiFillPrinter, AiOutlineSearch } from "react-icons/ai";
import ViewDetails from "../../components/subadmin/ipd/view patient details/viewDetails.jsx";
import PrintReceipt from "../../components/subadmin/opd/PrintReceipt.jsx";
import {
  FaChartLine,
  FaFileInvoice,
  FaMoneyBillWave,
  FaNotesMedical,
  FaSearch,
  FaSyringe,
} from "react-icons/fa";
import Payment from "../../components/subadmin/ipd/payment/paymentInfo.jsx";
import TreatmentInfo from "../../components/subadmin/ipd/treatment/treatmentInfo.jsx";
import DailyRound from "../../components/subadmin/ipd/daily round/dailyround.jsx";
import Investigation from "../../components/subadmin/ipd/investigation/investigation.jsx";
import BpSugar from "../../components/subadmin/ipd/bp Sugar Chart/bpSugarChart.jsx";
import Invoice from "../../components/subadmin/ipd/invoice/invoice.jsx";
import { useDispatch } from "react-redux";
import { GrCertificate } from "react-icons/gr";
import DischargeCertificate from "../../components/subadmin/ipd/discharge certificate/dischargeCertificate.jsx";
import { clearDischargeState } from "../../models/sub admin/ipd slice/dischargeSlice.js";
import useDischargeIpdVM from "../../viewmodels/sub admin/useDischargeIpdVM.js";

const Ipd = () => {
  const {
    patients,
    loading,
    error,
    handleDelete,
    clearFormData,
    updateIpdData,
    demoPatientData,
    setCurrentPatient,
    setIsDischarge,
    isDischarge,
  } = useIpdVM();
  const { updateBedStatus } = useBedVM();
  const [activeView, setActiveView] = useState("list");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [toggleSwitchBed, setToggleSwitchBed] = useState(false);
  const [toggleDischargeForm, setToggleDischargeForm] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [filteredPatients, setFilteredPatients] = useState([]);
  const dispatch = useDispatch();
  const { allDischargeIpdData } = useDischargeIpdVM();

  const onBack = () => {
    setActiveView("list");
    clearFormData();
    dispatch(clearDischargeState());
  };

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    console.log("filteration working");

    const filtered = patients.filter((p) =>
      isSameDay(new Date(p.date), currentDate)
    );
    setFilteredPatients(filtered); // initial table display
  }, [currentDate, loading, isDischarge]);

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

  const userRole = localStorage.getItem("userRole");

  const buttons = [
    {
      label: "View",
      icon: <FiEye className="text-sm" />,
      color: "bg-blue-500 hover:bg-blue-600",
      onClick: (patient) => {
        setActiveView("view");
        setSelectedPatient(patient);
      },
      title: "View",
      primary: true,
    },
    {
      label: "Update",
      icon: <FiEdit className="text-sm" />,
      color: "bg-indigo-600 hover:bg-indigo-700",
      onClick: (patient) => {
        setActiveView("update");
        setSelectedPatient(patient);
        setCurrentPatient(patient);
      },
      title: "Update",
      primary: true,
    },
    {
      label: "Discharged",
      icon: <FiArrowRightCircle className="text-sm" />,
      color: "bg-green-600 hover:bg-green-700",
      onClick: (patient) => {
        setToggleDischargeForm(true);
        setSelectedPatient(patient);
      },
      title: "Discharged",
      primary: false,
    },
    {
      label: "Switch",
      icon: <FiRepeat className="text-sm" />,
      color: "bg-yellow-500 hover:bg-yellow-600",
      onClick: (patient) => {
        setToggleSwitchBed(true);
        setSelectedPatient(patient);
      },
      title: "Switch Bed",
      primary: false,
    },
    {
      label: "D Certificate",
      icon: <GrCertificate className="text-sm" />,
      color: "bg-red-600 hover:bg-red-700",
      onClick: (patient) => {
        const isAlreadyGenerated = allDischargeIpdData.find(
          (d) => d.ipd_data == patient.id
        );
        if (isAlreadyGenerated) {
          alert("Discharge Certificate already exist");
        } else {
          setActiveView("dc");
          setSelectedPatient(patient);
        }
      },
      title: "D Certificate",
      primary: false,
    },
    {
      label: "Invoice",
      icon: <FaFileInvoice className="text-sm" />,
      color: "bg-teal-600 hover:bg-teal-700",
      onClick: (patient) => {
        setActiveView("invoice");
        setCurrentPatient(patient);
        if (patient?.hospital_service_data.length !== 0) {
          dispatch({
            type: "ipd/setInitialDataInhospital_service_data",
            payload: patient?.hospital_service_data,
          });
        }
      },
      title: "View Invoice",
      primary: false,
    },
    {
      label: "Payment",
      icon: <FaMoneyBillWave className="text-sm" />,
      color: "bg-purple-600 hover:bg-purple-700",
      onClick: (patient) => {
        setActiveView("payment");
        setCurrentPatient(patient);
      },
      title: "Make Payment",
      primary: false,
      show: ["superadmin", "accountant"].includes(userRole),
    },
    {
      label: "Daily Round",
      icon: <FaNotesMedical className="text-sm" />,
      color: "bg-orange-600 hover:bg-orange-700",
      onClick: (patient) => {
        setActiveView("daily_round");
        setCurrentPatient(patient);
      },
      title: "Daily Round Investigation",
      primary: false,
    },
    {
      label: "Treatment",
      icon: <FaSyringe className="text-sm" />,
      color: "bg-cyan-600 hover:bg-cyan-900",
      onClick: (patient) => {
        setActiveView("treatment");
        setCurrentPatient(patient);
      },
      title: "View Treatment",
      primary: false,
    },
    {
      label: "Investigation",
      icon: <FaSearch className="text-sm" />,
      color: "bg-blue-600 hover:bg-blue-700",
      onClick: (patient) => {
        setActiveView("investigation");
        setCurrentPatient(patient);
      },
      title: "View Treatment",
      primary: false,
    },
    {
      label: "BP/Sugar",
      icon: <FaChartLine className="text-sm" />,
      color: "bg-pink-600 hover:bg-pink-700",
      onClick: (patient) => {
        setActiveView("bp_sugar_chart");
        setCurrentPatient(patient);
      },
      title: "BP/Sugar Chart",
      primary: false,
    },
    {
      label: "Delete",
      icon: <FiTrash2 className="text-sm" />,
      color: "bg-red-600 hover:bg-red-700",
      onClick: (patient) => {
        handleDelete(patient.id);
        updateBedStatus({
          id: patient.bed_data.id,
          data: { status: "vacant" },
        });
      },
      title: "Delete",
      primary: false,
      show: userRole === "superadmin", // ✅ Only show for superadmin
    },
  ];

  if (loading) return <Loader />;
  if (error)
    return <div className="p-4 text-red-600">Error loading IPD data.</div>;

  if (activeView === "add")
    return <AddIpdForm onBack={onBack} heading="Add IPD" />;
  if (activeView === "update")
    return <UpdateIpdForm patient={selectedPatient} onBack={onBack} />;

  if (activeView === "view")
    return <ViewDetails patient={selectedPatient} onBack={onBack} />;

  if (activeView === "dc")
    return <DischargeCertificate patient={selectedPatient} onBack={onBack} />;

  if (activeView === "payment") return <Payment onBack={onBack} />;

  if (activeView === "treatment") return <TreatmentInfo onBack={onBack} />;

  if (activeView === "daily_round") return <DailyRound onBack={onBack} />;

  if (activeView === "investigation") return <Investigation onBack={onBack} />;

  if (activeView === "bp_sugar_chart") return <BpSugar onBack={onBack} />;

  if (activeView === "invoice") return <Invoice onBack={onBack} />;

  return (
    <>
      {toggleDischargeForm && (
        <DischargeForm
          title={
            selectedPatient.is_discharge === 1
              ? `Undischarge Patient`
              : `Discharge Patient`
          }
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
                is_discharge: selectedPatient.is_discharge === 1 ? 0 : 1,
                discharge_status:
                  selectedPatient.is_discharge === 1
                    ? "Admitted"
                    : "Discharged",
              },
            });

            await updateBedStatus({
              id: selectedPatient.bed_data.id,
              data: {
                status:
                  selectedPatient.is_discharge === 1 ? "occupied" : "vacant",
              },
            });

            setToggleDischargeForm(false);
          }}
        />
      )}
      {/* {toggleDischargeForm && <DischargeForm patient={selectedPatient} setToggleDischargeForm={setToggleDischargeForm}/>} */}
      {toggleSwitchBed && (
        <SwitchForm
          patient={selectedPatient}
          setToggleSwitchBed={setToggleSwitchBed}
        />
      )}
      <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            {/* Title */}
            <h2 className="text-2xl font-bold text-gray-800">IPD Patient</h2>
            {/* Search Bar */}
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search by name, ID, or mobile"
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 cursor-pointer border placeholder:text-blue-700 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
              />
            </div>

            {/* Toggle Discharge */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">
                {isDischarge === 1 ? "Discharged" : "Admitted"}
              </span>
              <button
                onClick={() => setIsDischarge((prev) => (prev === 1 ? 0 : 1))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isDischarge === 1 ? "bg-green-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    isDischarge === 1 ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Date Controls + Stats + Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrevDate}
                  className="flex items-center cursor-pointer gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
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
                  className="flex items-center gap-1 bg-blue-100 cursor-pointer hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
                >
                  Next
                </button>
              </div>

              {/* Patient Count */}
              <div className="text-gray-700 text-sm sm:text-base font-medium">
                Total Patients:{" "}
                <span className="text-blue-600 font-semibold">
                  {patients?.length}
                </span>
              </div>
            </div>

            {/* Add IPD Button */}
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer font-medium py-2 px-4 rounded-md shadow transition-colors"
              onClick={() => {
                setActiveView("add");
                clearFormData();
              }}
            >
              + Add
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
                      <td className="px-4 py-3 truncate">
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
                      <td className="px-4 py-3 truncate">
                        {patient.datetime_admission?.split(" ")[0] || "N/A"}
                      </td>
                      <td className="px-4 py-3 truncate">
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
                        <div
                          style={{ scrollbarWidth: "none" }}
                          className="overflow-x-auto no-scrollbar max-w-[220px] sm:max-w-[300px] px-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                        >
                          <div className="flex gap-3">
                            {buttons
                              .filter(
                                (btn) => btn.show === undefined || btn.show
                              ) // <-- ✅ filter first
                              .reduce((pairs, button, index, array) => {
                                if (index % 2 === 0) {
                                  pairs.push([array[index], array[index + 1]]);
                                }
                                return pairs;
                              }, [])
                              .map((pair, idx) => (
                                <div
                                  key={idx}
                                  className="flex-shrink-0 grid grid-cols-1 gap-2"
                                >
                                  {pair.map((btn, i) => {
                                    if (!btn) return null;

                                    // Discharge logic
                                    const isDischargeButton =
                                      btn.label === "Discharged";
                                    const isDischarged =
                                      patient.is_discharge === 1;

                                    const dynamicLabel =
                                      isDischargeButton && isDischarged
                                        ? "UnDischarge"
                                        : btn.label;

                                    const dynamicColor =
                                      isDischargeButton && isDischarged
                                        ? "bg-red-600 hover:bg-red-700"
                                        : btn.color;

                                    return (
                                      <button
                                        key={i}
                                        className={`${dynamicColor} text-white px-2 py-1 cursor-pointer rounded-md flex items-center gap-1 text-xs whitespace-nowrap transition-colors duration-200`}
                                        title={btn.title}
                                        onClick={() => btn.onClick(patient)}
                                      >
                                        {btn.icon}
                                        <span className="hidden sm:inline">
                                          {dynamicLabel}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              ))}
                          </div>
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
