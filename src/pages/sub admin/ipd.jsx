import {
  FiEdit,
  FiTrash2,
  FiArrowRightCircle,
  FiRepeat,
  FiClipboard,
} from "react-icons/fi";
import Loader from "../../components/Loader.jsx";
import useIpdVM from "../../viewmodels/sub admin/useIpdVM.js";
import { useState } from "react";
import AddIpdForm from "../../components/subadmin/ipd/AddIpdForm.jsx";
import UpdateIpdForm from "../../components/subadmin/ipd/form compo to update ipd/updateIpdForm.jsx";
import SwitchForm from "../../components/subadmin/ipd/swtich form/swtichForm.jsx";
import DischargeForm from "../../components/subadmin/ipd/discharge form/discharge.jsx";
import useBedVM from "../../viewmodels/sub admin/useBedVM.js";

const Ipd = () => {
  const { patients, loading, error, handleDelete, clearFormData, updateIpdData } = useIpdVM();
  const { updateBedStatus } = useBedVM();
  const [activeView, setActiveView] = useState("list");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [toggleSwitchBed, setToggleSwitchBed] = useState(false);
  const [toggleDischargeForm, setToggleDischargeForm] = useState(false);

  const onBack = () => {
    setActiveView("list");
    clearFormData();
  };

  if (loading) return <Loader />;
  if (error)
    return <div className="p-4 text-red-600">Error loading IPD data.</div>;

  if (activeView === "add") return <AddIpdForm onBack={onBack} heading="Add IPD" />;
  if (activeView === "update") return <UpdateIpdForm patient={selectedPatient} onBack={onBack} />;

  return (<>
  {toggleDischargeForm && <DischargeForm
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
}
  {/* {toggleDischargeForm && <DischargeForm patient={selectedPatient} setToggleDischargeForm={setToggleDischargeForm}/>} */}
  {toggleSwitchBed && <SwitchForm onBack={onBack} patient={selectedPatient} setToggleSwitchBed={setToggleSwitchBed}/>}
  <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            IPD Patient Records
          </h2>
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

        {patients.length === 0 ? (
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
                {patients.map((patient, index) => (
                  <tr key={patient.id || index} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3">{patient.id || "N/A"}</td>
                    <td className="px-4 py-3">
                      {patient.bed_data?.name || "N/A"}
                    </td>
                    <td className="px-4 py-3">
                      {patient.patient_name || "N/A"}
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
                        <button
                          className="bg-green-600 hover:bg-green-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                          title="Discharged"
                          onClick={() => {
                            setToggleDischargeForm(true);
                            setSelectedPatient(patient);
                          }}
                        >
                          <FiArrowRightCircle className="text-sm" />
                          <span className="hidden sm:inline">Discharged</span>
                        </button>
                        <button
                          className="bg-yellow-500 hover:bg-yellow-600 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                          title="Switch Bed"
                          onClick={() => {setToggleSwitchBed(true); setSelectedPatient(patient);}}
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
                          className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-md flex items-center gap-1 text-xs"
                          title="Delete"
                          onClick={() => {handleDelete(patient.id); updateBedStatus({id: patient.bed_data.id, data: {status: "vacant"}})} }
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
