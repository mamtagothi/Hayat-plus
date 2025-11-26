import { useState, useEffect } from "react";
import BackBtn from "../../../../components/BackBtn.jsx";
import InputField from "../../input.jsx";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import useDischargeIpdVM from "../../../../viewmodels/sub admin/useDischargeIpdVM.js";
import useDiagnosisVM from "../../../../viewmodels/sub admin/useDiagnosisVM.js";
import useMedicineVM from "../../../../viewmodels/sub admin/useMedicineVM.js"; // Add this
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM.js"; // Add this
import { format, addDays } from "date-fns";
import { FiChevronDown, FiChevronUp, FiTrash2 } from "react-icons/fi";
import { AiOutlineDelete } from "react-icons/ai";
import useOpinionVM from "../../../../viewmodels/sub admin/useOpinionVM.js";
import {
  createDischarge,
  updateDischarge,
} from "../../../../models/sub admin/ipd slice/dischargeSlice.js";
import { useDispatch } from "react-redux";
import { clearDischargeState } from "../../../../models/sub admin/ipd slice/dischargeSlice.js";

function DischargeCertificate({ patient, dischargeData, onBack }) {
  // Rest of your helper functions remain same...
  const addClinicalNote = () => {
    const selected = allOpinion.find(
      (d) => d.opinion_name === clinicalNoteInput
    );
    if (selected) {
      addToArray({ opinion_data: selected.id }, "clinical_notes");
      setClinicalNoteInput("");
    }
  };

  const addAdvice = () => {
    const selected = allOpinion.find((d) => d.opinion_name === adviceInput);
    if (selected) {
      addToArray({ opinion_details_data: selected.id }, "adviced");
      setAdviceInput("");
    }
  };

  const addNote = () => {
    const selected = allOpinion.find((d) => d.opinion_name === noteInput);
    if (selected) {
      addToArray({ opinion_details_data: selected.id }, "Note");
      setNoteInput("");
    }
  };

  const addMedicine = () => {
    const selected = medicineList.find(
      (m) => m.medicine_name === medicineInput
    );
    if (selected && medicineDose) {
      addToArray(
        {
          medicine_data: selected.id,
          doses: medicineDose,
          intake_type: medicineIntake,
          quantity: selected.quantity || "10",
        },
        "Rx"
      );
      setMedicineInput("");
      setMedicineDose("");
    }
  };

  const isEditMode = !!dischargeData;
  const dispatch = useDispatch();

  const { inputFieldsForSr_noDate, inputFieldsForNameAgeDataTime } = useIpdVM();
  const {
    formData,
    handleChange,
    addToArray,
    removeToArray,
    patchReqFormData,
  } = useDischargeIpdVM();

  const { diagnosisList } = useDiagnosisVM();
  const { allMedicine: medicineList } = useMedicineVM();
  const { allStaff: staffList } = useStaffVM();
  const { allOpinion } = useOpinionVM();

  const [diagnosisInput, setDiagnosisInput] = useState("");
  const [clinicalNoteInput, setClinicalNoteInput] = useState("");
  const [adviceInput, setAdviceInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [medicineInput, setMedicineInput] = useState("");
  const [medicineDose, setMedicineDose] = useState("");
  const [medicineIntake, setMedicineIntake] = useState("After Meal");
  const [nextVisitDays, setNextVisitDays] = useState("");
  const [nextVisitUnit, setNextVisitUnit] = useState("days");
  const [showSundayWarning, setShowSundayWarning] = useState(false);
  const [dischargeType, setDischargeType] = useState("");
  const [selectedStaff, setSelectedStaff] = useState("");
  const [investigation, setInvestigation] = useState(
    "All Reports are Attached...!"
  );

  const [dischargeCondition, setDischargeCondition] = useState({
    GC: "",
    BP: "",
    PR: "",
    "RSB/L": "",
    CVS: "",
    CNS: "",
    date_time: format(new Date(), "yyyy-MM-dd"),
  });

  const units = ["days", "weeks", "months", "years"];

  // Prefill for Create
  useEffect(() => {
    if (patient && !isEditMode) {
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "sr_no", value: patient.sr_no || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "date", value: patient.date || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "bed_data", value: patient.bed_data?.id || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "doctor_data", value: patient.doctor_data?.id || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "patient_name", value: patient.patient_name || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "age", value: patient.age || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: {
          name: "gender",
          value: patient.gender === "Female" ? "F" : "M",
        },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "address", value: patient.address || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: { name: "mobile", value: patient.mobile || "" },
      });
      dispatch({
        type: "discharge/updateFormField",
        payload: {
          name: "datetime_admission",
          value: patient.datetime_admission || "",
        },
      });
    }
  }, [patient, dispatch, isEditMode]);

  // Prefill for Edit Mode
  useEffect(() => {
    if (isEditMode && dischargeData) {
      // Basic fields
      Object.keys(dischargeData).forEach((key) => {
        if (
          key !== "discharge_condition" &&
          key !== "Rx" &&
          key !== "diagnosis" &&
          key !== "clinical_notes" &&
          key !== "adviced" &&
          key !== "Note"
        ) {
          dispatch({
            type: "discharge/updateFormField",
            payload: { name: key, value: dischargeData[key] || "" },
          });
        }
      });

      // Discharge Condition
      if (dischargeData.discharge_condition) {
        setDischargeCondition({
          GC: dischargeData.discharge_condition.GC || "",
          BP: dischargeData.discharge_condition.BP || "",
          PR: dischargeData.discharge_condition.PR || "",
          "RSB/L":
            dischargeData.discharge_condition.RSB_L ||
            dischargeData.discharge_condition["RSB/L"] ||
            "",
          CVS: dischargeData.discharge_condition.CVS || "",
          CNS: dischargeData.discharge_condition.CNS || "",
          date_time:
            dischargeData.discharge_condition.date_time ||
            format(new Date(), "yyyy-MM-dd"),
        });
      }

      // Arrays (Diagnosis, Rx, etc.)
      if (dischargeData.diagnosis) {
        dispatch({
          type: "discharge/patchReqFormData",
          payload: {
            diagnosis: dischargeData.diagnosis.map((d) => ({
              diagnosis_data: d.diagnosis_data?.id || d.diagnosis_data,
            })),
          },
        });
      }
      if (dischargeData.Rx) {
        dispatch({
          type: "discharge/patchReqFormData",
          payload: {
            Rx: dischargeData.Rx.map((r) => ({
              medicine_data: r.medicine_data?.id || r.medicine_data,
              doses: r.doses,
              intake_type: r.intake_type,
            })),
          },
        });
      }
      if (dischargeData.clinical_notes) {
        dispatch({
          type: "discharge/patchReqFormData",
          payload: {
            clinical_notes: dischargeData.clinical_notes.map((c) => ({
              opinion_data: c.opinion_data?.id || c.opinion_data,
            })),
          },
        });
      }
      if (dischargeData.adviced) {
        dispatch({
          type: "discharge/patchReqFormData",
          payload: {
            adviced: dischargeData.adviced.map((a) => ({
              opinion_details_data:
                a.opinion_details_data?.id || a.opinion_details_data,
            })),
          },
        });
      }
      if (dischargeData.Note) {
        dispatch({
          type: "discharge/patchReqFormData",
          payload: {
            Note: dischargeData.Note.map((n) => ({
              opinion_details_data:
                n.opinion_details_data?.id || n.opinion_details_data,
            })),
          },
        });
      }

      setInvestigation(
        dischargeData.investigation || "All Reports are Attached...!"
      );
      setSelectedStaff(
        dischargeData.staff_data?.id || dischargeData.staff_data || ""
      );
      setDischargeType(dischargeData.discharge_type || "");

      // Parse next visit
      if (dischargeData.next_visit) {
        const match = dischargeData.next_visit.match(
          /(\d+)\s*(days?|weeks?|months?|years?)/i
        );
        if (match) {
          setNextVisitDays(match[1]);
          setNextVisitUnit(
            match[2].toLowerCase().includes("week")
              ? "weeks"
              : match[2].toLowerCase().includes("month")
              ? "months"
              : match[2].toLowerCase().includes("year")
              ? "years"
              : "days"
          );
        }
      }
    }
  }, [dischargeData, isEditMode, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      sr_no: formData.sr_no,
      date: formData.date,
      bed_data: patient.bed_data?.id,
      doctor_data: patient.doctor_data?.id,
      staff_data: parseInt(selectedStaff),
      ipd_data: patient.id,
      patient_name: formData.patient_name,
      age: formData.age.toString(),
      gender: formData.gender,
      address: formData.address,
      mobile: formData.mobile.toString(),
      datetime_admission: formData.datetime_admission,
      datetime_discharge: format(new Date(), "yyyy-MM-dd HH:mm"),
      discharge_condition: {
        ...dischargeCondition,
        RSB_L: dischargeCondition["RSB/L"],
      },
      diagnosis: patchReqFormData.diagnosis || [],
      clinical_notes: patchReqFormData.clinical_notes || [],
      adviced: patchReqFormData.adviced || [],
      Note: patchReqFormData.Note || [],
      Rx: patchReqFormData.Rx || [],
      next_visit: getNextVisitDate(),
      investigation: investigation,
      discharge_type: dischargeType,
    };

    const action = isEditMode
      ? updateDischarge({ id: dischargeData.id, data: payload })
      : createDischarge(payload);

    dispatch(action).then(() => {
      dispatch(clearDischargeState());
      onBack?.();
    });
  };

  function getNextVisitDate() {
    if (!nextVisitDays) return "";
    const days =
      nextVisitUnit === "weeks"
        ? nextVisitDays * 7
        : nextVisitUnit === "months"
        ? nextVisitDays * 30
        : nextVisitUnit === "years"
        ? nextVisitDays * 365
        : nextVisitDays;
    const nextDate = addDays(new Date(), days);
    return format(nextDate, "dd/MM/yyyy (EEEE)");
  }

  useEffect(() => {
    if (!nextVisitDays) {
      setShowSundayWarning(false);
      return;
    }

    const days =
      nextVisitUnit === "weeks"
        ? nextVisitDays * 7
        : nextVisitUnit === "months"
        ? nextVisitDays * 30
        : nextVisitUnit === "years"
        ? nextVisitDays * 365
        : nextVisitDays;

    const nextDate = addDays(new Date(), days);
    const isSunday = format(nextDate, "EEEE") === "Sunday";

    setShowSundayWarning(isSunday);
  }, [nextVisitDays, nextVisitUnit]);

  return (
    <div className="p-4 max-w-full mx-auto">
      <BackBtn heading="Ipd Discharge Certificate" onBack={onBack} />

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Patient Header */}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {inputFieldsForSr_noDate.map((f) => (
              <InputField
                key={f.name}
                {...f}
                value={formData[f.name]}
                onChange={handleChange}
                disabled={true}
              />
            ))}
          </div>

          <InputField
            label="Patient Name *"
            name="patient_name"
            value={formData.patient_name}
            onChange={handleChange}
            disabled={true}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bed *
            </label>
            <div className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-300">
              {patient?.bed_data?.name} - {patient?.bed_data?.bed_number}
            </div>
          </div>

          {/* Doctor - Prefilled */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Doctor *
            </label>
            <div className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-300">
              Dr. {patient?.doctor_data?.doctor_name}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {inputFieldsForNameAgeDataTime.map((f) => (
              <InputField
                key={f.name}
                {...f}
                value={formData[f.name]}
                onChange={handleChange}
                disabled={true}
              />
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender *
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
                disabled
              >
                <option value="">Select</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
              </select>
            </div>

            <InputField
              label="Mobile *"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              disabled={true}
            />
          </div>

          <InputField
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            disabled={true}
          />
        </div>

        {/* Diagnosis */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Diagnosis *</h3>
          <div className="flex gap-3">
            <input
              list="diagnosis-list"
              value={diagnosisInput}
              onChange={(e) => setDiagnosisInput(e.target.value)}
              placeholder="Enter diagnosis"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
            />
            <datalist id="diagnosis-list">
              {diagnosisList.map((d) => (
                <option key={d.id} value={d.diagnosis_name} />
              ))}
            </datalist>
            <button
              type="button"
              onClick={() => {
                const selected = diagnosisList.find(
                  (d) => d.diagnosis_name === diagnosisInput
                );
                if (selected) {
                  addToArray({ diagnosis_data: selected.id }, "diagnosis");
                  setDiagnosisInput("");
                }
              }}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-xl font-medium hover:bg-blue-700 transition"
            >
              + Add
            </button>
          </div>
          {patchReqFormData.diagnosis?.length > 0 && (
            <div className="mt-4 space-y-2">
              {patchReqFormData.diagnosis.map((d, i) => {
                const name =
                  diagnosisList.find((x) => x.id === d.diagnosis_data)
                    ?.diagnosis_name || "Unknown";
                return (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-blue-50 px-4 py-3 rounded-xl"
                  >
                    <span className="font-medium text-blue-900">{name}</span>
                    <button
                      type="button"
                      onClick={() => removeToArray(i, "diagnosis")}
                      className="text-red-600"
                    >
                      <AiOutlineDelete size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Clinical Notes */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Clinical Notes *</h3>
          <div className="flex gap-3">
            <input
              list="clinical-notes"
              value={clinicalNoteInput}
              onChange={(e) => setClinicalNoteInput(e.target.value)}
              placeholder="Enter clinical notes"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
            />
            <datalist id="clinical-notes">
              {allOpinion.map((d) => (
                <option key={d.id} value={d.opinion_name} />
              ))}
            </datalist>
            <button
              type="button"
              onClick={addClinicalNote}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-xl font-medium hover:bg-blue-700 transition"
            >
              + Add
            </button>
          </div>

          {/* Added List with Delete Buttons - Same as Diagnosis */}
          {patchReqFormData.clinical_notes?.length > 0 && (
            <div className="mt-4 space-y-2">
              {patchReqFormData.clinical_notes.map((item, i) => {
                const name =
                  allOpinion.find((o) => o.id === item.opinion_data)
                    ?.opinion_name || "Unknown";
                return (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-blue-50 px-4 py-3 rounded-xl"
                  >
                    <span className="font-medium text-blue-900">{name}</span>
                    <button
                      type="button"
                      onClick={() => removeToArray(i, "clinical_notes")}
                      className="text-red-600 hover:text-red-800"
                    >
                      <AiOutlineDelete size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Discharge Type */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Type of Discharge *
          </label>
          <select
            value={dischargeType}
            onChange={(e) => setDischargeType(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select</option>
            <option>Discharge</option>
            <option>Discharge on Request</option>
            <option>LAMA (Left Against Medical Advice)</option>
            <option>Refer</option>
          </select>
        </div>

        {/* Discharge Condition */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">
            Discharge Condition *
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {["GC", "BP", "PR", "RSB/L", "CVS", "CNS"].map((field) => (
              <InputField
                key={field}
                label={field}
                value={dischargeCondition[field]}
                onChange={(e) =>
                  setDischargeCondition((prev) => ({
                    ...prev,
                    [field]: e.target.value,
                  }))
                }
              />
            ))}
          </div>
        </div>

        {/* Rx (Prescription) */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Rx:</h3>
          <div className="space-y-4">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <input
                  list="medicine-list"
                  value={medicineInput}
                  onChange={(e) => setMedicineInput(e.target.value)}
                  placeholder="Medicine name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
                />
                <datalist id="medicine-list">
                  {medicineList.map((m) => (
                    <option key={m.id} value={m.medicine_name} />
                  ))}
                </datalist>
              </div>
              <input
                placeholder="Dosage (e.g., 1-0-1)"
                value={medicineDose}
                onChange={(e) => setMedicineDose(e.target.value)}
                className="w-40 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={medicineIntake}
                onChange={(e) => setMedicineIntake(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-300"
              >
                <option>After Meal</option>
                <option>Before Meal</option>
              </select>
              <button
                type="button"
                onClick={addMedicine}
                className="bg-blue-600 text-white px-3 py-1.5 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                + Add
              </button>
            </div>
            {patchReqFormData.Rx?.length > 0 && (
              <div className="space-y-2">
                {patchReqFormData.Rx.map((rx, i) => (
                  <div
                    key={i}
                    className="bg-green-50 px-4 py-3 rounded-xl flex justify-between"
                  >
                    <span>
                      {
                        medicineList.find((m) => m.id === rx.medicine_data)
                          ?.medicine_name
                      }{" "}
                      - {rx.doses} ({rx.intake_type})
                    </span>
                    <button
                      type="button"
                      onClick={() => removeToArray(i, "Rx")}
                      className="text-red-600"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Investigation */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Investigation
          </label>

          <input
            type="text"
            placeholder="Enter Investigation Details..."
            value={investigation}
            onChange={(e) => setInvestigation(e.target.value)}
            className="
      bg-blue-50 
      border border-blue-200 
      rounded-xl 
      px-4 
      py-3 
      w-full 
      font-medium 
      text-blue-900 
      focus:outline-none 
      focus:ring-2 
      focus:ring-blue-400
    "
          />
        </div>

        {/* Advice */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Advise:</h3>
          <div className="flex gap-3">
            <input
              list="advice-list"
              value={adviceInput}
              onChange={(e) => setAdviceInput(e.target.value)}
              placeholder="Enter advice"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
            />
            <datalist id="advice-list">
              {allOpinion.map((d) => (
                <option key={d.id} value={d.opinion_name} />
              ))}
            </datalist>
            <button
              type="button"
              onClick={addAdvice}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-xl font-medium hover:bg-blue-700 transition"
            >
              + Add
            </button>
          </div>

          {/* List with Delete */}
          {patchReqFormData.adviced?.length > 0 && (
            <div className="mt-4 space-y-2">
              {patchReqFormData.adviced.map((item, i) => {
                const name =
                  allOpinion.find((o) => o.id === item.opinion_details_data)
                    ?.opinion_name || "Unknown";
                return (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-blue-50 px-4 py-3 rounded-xl"
                  >
                    <span className="font-medium text-blue-900">{name}</span>
                    <button
                      type="button"
                      onClick={() => removeToArray(i, "adviced")}
                      className="text-red-600 hover:text-red-800"
                    >
                      <AiOutlineDelete size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Next Visit */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Next Visit</h3>
          <div className="flex gap-3 items-center">
            <input
              type="number"
              value={nextVisitDays}
              onChange={(e) => setNextVisitDays(e.target.value)}
              placeholder="Enter number (e.g., 5 days)"
              className="w-32 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={nextVisitUnit}
              onChange={(e) => setNextVisitUnit(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-300"
            >
              {units.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
          {nextVisitDays && (
            <div className="mt-3 p-4 bg-yellow-50 border border-yellow-300 rounded-xl">
              <p className="font-medium text-yellow-800">
                Next Visit: {getNextVisitDate()}
                {showSundayWarning && (
                  <span className="block text-red-600 mt-1">
                    Warning: Hospital is closed on Sunday
                  </span>
                )}
              </p>
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Notes:</h3>
          <div className="flex gap-3">
            <input
              list="notes-list"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Enter notes"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
            />
            <datalist id="notes-list">
              {allOpinion.map((d) => (
                <option key={d.id} value={d.opinion_name} />
              ))}
            </datalist>
            <button
              type="button"
              onClick={addNote}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-xl font-medium hover:bg-blue-700 transition"
            >
              + Add
            </button>
          </div>

          {/* List with Delete */}
          {patchReqFormData.Note?.length > 0 && (
            <div className="mt-4 space-y-2">
              {patchReqFormData.Note.map((item, i) => {
                const name =
                  allOpinion.find((o) => o.id === item.opinion_details_data)
                    ?.opinion_name || "Unknown";
                return (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-blue-50 px-4 py-3 rounded-xl"
                  >
                    <span className="font-medium text-blue-900">{name}</span>
                    <button
                      type="button"
                      onClick={() => removeToArray(i, "Note")}
                      className="text-red-600 hover:text-red-800"
                    >
                      <AiOutlineDelete size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Staff Selection */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Staff *
          </label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setSelectedStaff(e.target.value)}
            value={selectedStaff}
          >
            <option>Select Staff</option>
            {staffList.map((s) => (
              <option key={s.id} value={s.id}>
                {s.staff_name} ({s.department})
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-2.5 rounded-2xl transition shadow-lg"
        >
          Submit Discharge
        </button>
      </form>
    </div>
  );
}

export default DischargeCertificate;
