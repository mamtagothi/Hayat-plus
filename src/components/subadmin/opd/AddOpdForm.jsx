import { useState, useEffect } from "react";
import { AiOutlinePlus, AiOutlineDelete } from "react-icons/ai";
import { useOpdViewModel } from "../../../viewmodels/sub admin/useOpdVM";
import Loader from "../../Loader";
import InputField from "../input";
import { IoMdArrowRoundBack } from "react-icons/io";
import useMedicineVM from "../../../viewmodels/sub admin/useMedicineVM.js";
import useComplaintVM from "../../../viewmodels/sub admin/useComplaintVM.js";
import useDiagnosisVM from "../../../viewmodels/sub admin/useDiagnosisVM.js";
import { addDays, addMonths, addWeeks, format } from "date-fns";
import PastHistoryInput from "../ipd/form compo to update ipd/pastHistoryForm.jsx";
import useHistoryVM from "../../../viewmodels/sub admin/useHIstoryVM.js";

const AddOpdForm = ({ onBack, patient, isReadOnly, isDoctor, patchreq }) => {
  const {
    createNewOpd,
    services,
    doctors,
    handleAddService,
    addedServices,
    totalAmount,
    setSelectedServiceId,
    selectedServiceId,
    handleRemoveService,
    setAddedServices,
    updateExistingOpd,
  } = useOpdViewModel();

  const { allMedicine, createNewMedicine } = useMedicineVM();
  const { allComplaints, createNewComplaint } = useComplaintVM();
  const { allHistory } = useHistoryVM();

  //! logic for the cheif complaints
  //? ---------------------------------------------------------------------------------------------------------------------------------------------

  const [complaintDurationInput, setComplaintDurationInput] = useState("");

  const handleComplaintDurationChange = (e) => {
    const value = e.target.value;
    setComplaintDurationInput(value);

    // Check if value matches pattern like "4 Day", "3 Week", etc.
    const match = value.match(/^(\d+)\s*(Hours|Day|Week|Month|Year)$/i);
    if (match) {
      const number = match[1];
      const unit = match[2];
      setForm((prev) => ({
        ...prev,
        complaintDuration: `${number} ${unit}`,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        complaintDuration: "",
      }));
    }
  };

  const handleOpinionInput = (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, opinionInput: value }));
  };

  //! logic for the cheif complaints ends here
  //?-------------------------------------------------------------------------------------------------------------------------------------------------------

  //! logic for the diagnosis
  //? ---------------------------------------------------------------------------------------------------------------------------------------------

  const { diagnosisList } = useDiagnosisVM();
  const [diagnosisDetail, setDiagnosisDetail] = useState([]);
  const [existingDiagnosisDetail, setExistingDiagnosisDetail] = useState([]);
  const [diagnosisInput, setDiagnosisInput] = useState("");

  const [formDiagnosis, setFormDiagnosis] = useState({
    diagnosis_data: "",
    numberOfDays: "",
    durationUnit: "",
  });
  const handleAddDiagnosis = () => {
    const diagonsisIdToAdd = parseInt(formDiagnosis.diagnosis_data);

    const isDuplicate = diagnosisDetail.some(
      (data) => diagonsisIdToAdd === data.diagnosis_data
    );

    if (isDuplicate) {
      alert("can not add duplicate data");
      return;
    }

    if (!formDiagnosis.diagnosis_data) {
      alert("not able to add the data");
      return;
    }

    const entry = {
      diagnosis_data: parseInt(formDiagnosis.diagnosis_data),
    };

    setDiagnosisDetail((prev) => [...prev, entry]);
    setFormDiagnosis({
      diagnosis_data: "",
      numberOfDays: "",
      durationUnit: "",
    });
  };

  const handleRemoveDiagnosis = (index) => {
    setDiagnosisDetail((prev) => prev.filter((_, i) => i !== index));
  };

  const handleChangeDiagnosis = (e) => {
    const { name, value } = e.target;

    setDiagnosisInput(value);

    // Find the full object by name
    const selected = diagnosisList.find(
      (data) => data.diagnosis_name === value
    );

    // If match found, store ID, else store as-is (e.g. user typing)
    setFormDiagnosis((prev) => ({
      ...prev,
      [name]: selected ? selected.id : value,
    }));
  };

  //! logic for the diagnosis ends here
  //? ---------------------------------------------------------------------------------------------------------------------------------------------

  //? --------------------------------------------------------------------------------------------------------------------------------------------
  //* logs for the debuging

  // console.log(existingDiagnosisDetail, "this is the detials");

  //? ---------------------------------------------------------------------------------------------------------------------------------------------

  //! logics for the past history
  //? -----------------------------------------------------------------------------------------------------------------------------------------

  const [previousPastHistory, setPreviousPastHistory] = useState([]);

  const [currentPastHistory, setCurrentPastHistory] = useState([]);

  console.log(currentPastHistory, "this is payload to send");

  const addToCurrentPastHistory = (name, duration) => {
    // Find the matching item from the list
    const nameToId = allHistory.find((item) => item.name === name)?.id;

    if (!nameToId) {
      console.warn(`Past history name "${name}" not found in the list.`);
      return;
    }

    // Add the new entry
    setCurrentPastHistory((prev) => [
      ...prev,
      {
        past_history_data: nameToId, // contains both id and name
        duration: duration,
      },
    ]);
  };

  const removeCurrentPastHistoryOpd = (i) => {
    const filterOutPastHistory = currentPastHistory.filter(
      (data, idx) => i !== idx
    );

    setCurrentPastHistory(filterOutPastHistory);
  };

  //! logics for the past history ends here
  //?-------------------------------------------------------------------------------------------------------------------------------------------------------
  const nowISTForInput = () => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());
    const o = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    return `${o.year}-${o.month}-${o.day}T${o.hour}:${o.minute}`;
  };

  const [form, setForm] = useState({
    sr_no: "",
    date: nowISTForInput(),
    patient_name: "",
    age: "",
    gender: "",
    address: "",
    mobile_no: "",
    doctor_data: "",
    payment_mode: "",
  });

  const [allDeitsuggestions, setAllDietSuggestions] = useState([]);
  const [deitsuggestions, setDietSuggestions] = useState("");

  const handleDietInput = (e) => {
    const value = e.target.value;
    setDietSuggestions(value);
  };

  const handleAddDiet = () => {
    if (deitsuggestions.trim() === "") {
      alert("Please enter a dietary suggestion.");
    }
    setAllDietSuggestions((prev) => [...prev, deitsuggestions]);
    setDietSuggestions("");
  };

  const handleRemoveDeit = (index) => {
    setAllDietSuggestions((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    if (patient) {
      const {
        sr_no,
        date,
        patient_name,
        age,
        gender,
        address,
        mobile_no,
        doctor_data,
        payment_mode,
        service_id,
        next_visit,
        advice,
        suggested_diet,
        notes,
        past_history,
      } = patient;

      setAddedServices(service_id || []);

      setPreviousPastHistory(past_history);

      setForm({
        sr_no: sr_no || "",
        date: date || "",
        patient_name: patient_name || "",
        age: age?.toString() || "",
        gender: gender || "",
        address: address || "",
        mobile_no: mobile_no?.toString() || "",
        doctor_data: doctor_data?.id || "",
        payment_mode: payment_mode || "",
        next_visit: next_visit || "",
        advise: advice || "",
        notes: notes || "",
      });

      if (patient?.chief_complaints?.length) {
        const flatComplaints = patient.chief_complaints.map((c) => ({
          id: c.complaints_data.id,
          name: c.complaints_data.name,
          duration: c.duration,
          optional: c.optional,
        }));
        setSelectedComplaints(flatComplaints);
      }

      setVitals(patient?.vitals || {});

      setExamination(patient?.examination || {});

      if (patient?.given_medicine?.length) {
        const flattened = patient?.given_medicine.map((item) => ({
          id: item.medicine_data.id,
          name: item.medicine_data.name,
          quantity: item.quantity,
          doses: item.doses,
          intake: item.intake_type,
        }));
        setSelectedMedicine(flattened || []);
      }

      setAllDietSuggestions(suggested_diet || []);

      setExistingDiagnosisDetail(patient?.diagnosis_detail || []);
    }
  }, [patient]);

  const apiData = patient;

  const initialData = {
    vitals: apiData?.vitals || {},

    examination: apiData?.examination || {},

    chief_complaints: (apiData?.chief_complaints || []).map((c) => ({
      id: c.complaints_data.id,
      duration: c.duration,
    })),

    given_medicine: (apiData?.given_medicine || []).map((m) => ({
      id: m.medicine_data.id,
      name: m.medicine_data.name,
      quantity: m.quantity,
      doses: m.doses,
    })),

    advice: apiData?.advice || "",

    next_visit: apiData?.next_visit || "",
  };

  //? passing the patient data to the form state

  // Complaints
  const [chiefComplaints, setChiefComplaints] = useState([]);
  const [selectedComplaints, setSelectedComplaints] = useState([]);

  const [givenMedicine, setGivenMedicine] = useState([]);

  const [selectedMedicine, setSelectedMedicine] = useState([]);

  const handleRemoveMedicine = (index) => {
    setSelectedMedicine((prev) => prev.filter((_, i) => i !== index));
  };

  const [examination, setExamination] = useState({});

  const handleExaminationChange = (e) => {
    const { name, value } = e.target;
    setExamination((prev) => ({ ...prev, [name]: value }));
  };

  const handleComplaintInput = async (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, complaintInput: value }));
  };

  const handleAddComplaint = async () => {
    let selected = allComplaints.find((c) => c.name === form.complaintInput);

    if (!selected) {
      try {
        const response = await createNewComplaint({
          name: form.complaintInput,
        });

        // Assuming the response contains the newly created complaint object
        selected = response?.data || { name: form.complaintInput }; // fallback if needed

        // Optionally update allComplaints here, if needed
        // setAllComplaints(prev => [...prev, selected]);
      } catch (error) {
        console.error("Failed to create complaint:", error);
        return; // stop execution if creation fails
      }
    }

    if (selected && form.complaintDuration) {
      const complaintData = {
        id: selected.id,
        name: selected.name,
        duration: form.complaintDuration,
        optional: form.opinionInput,
      };

      setSelectedComplaints((prev) => [...prev, complaintData]);
      setChiefComplaints((prev) => [...prev, complaintData]);
      setForm((prev) => ({
        ...prev,
        complaintInput: "",
        complaintDuration: "",
        opinionInput: "",
      }));
      setComplaintDurationInput("");
    } else {
      // alert("Please select a valid complaint and duration.");
    }
  };

  const handleRemoveComplaint = (index) => {
    setSelectedComplaints((prev) => prev.filter((_, i) => i !== index));
  };

  const [vitals, setVitals] = useState({});

  const [sugarValue, setSugarValue] = useState("");
  const [sugarType, setSugarType] = useState("");

  const handleAddSugar = () => {
    if (!sugarValue || !sugarType) return;

    const newEntry = `${sugarType}:${sugarValue}`;
    setVitals((prev) => ({
      ...prev,
      Sugar: [...(prev.Sugar || []), newEntry],
    }));

    // Reset inputs
    setSugarValue("");
    setSugarType("");
  };

  const handleRemoveSugar = (indexToRemove) => {
    setVitals((prev) => ({
      ...prev,
      Sugar: prev.Sugar.filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const handleVitalsChange = (e) => {
    const { name, value } = e.target;
    setVitals((prev) => ({ ...prev, [name]: value }));
  };

  const handleMedicineInput = async (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, medicineInput: value }));
  };

  const handleAddMedicine = async () => {
    const dosePattern = /^\d{1,2}-\d{1,2}-\d{1,2}$/;

    if (!dosePattern.test(form.medicineDose)) {
      alert("Please enter a valid dose format (e.g., 1-0-1).");
      return;
    }

    let selected = allMedicine.find(
      (m) => m.medicine_name === form.medicineInput
    );

    if (!selected) {
      try {
        const response = await createNewMedicine({
          medicine_name: form.medicineInput,
        });

        selected = response?.data || { name: form.medicineInput }; // fallback if needed
      } catch (error) {
        console.error("Failed to create complaint:", error);
        return; // stop execution if creation fails
      }
    }

    if (selected && form.medicineQty && form.medicineDose) {
      setGivenMedicine((prev) => [
        ...prev,
        {
          id: selected.id,
          name: selected.medicine_name || selected.name,
          quantity: form.medicineQty,
          doses: form.medicineDose,
          intake: form.mealTime,
        },
      ]);

      setSelectedMedicine((prev) => [
        ...prev,
        {
          id: selected.id,
          name: selected.medicine_name || selected.name,
          quantity: form.medicineQty,
          doses: form.medicineDose,
          intake: form.mealTime,
        },
      ]);

      setForm((prev) => ({
        ...prev,
        medicineInput: "",
        medicineQty: "",
        medicineDose: "",
      }));
    } else {
      // alert("Please complete medicine, quantity, and dose.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required receptionist fields
    const requiredFields = [
      "sr_no",
      "date",
      "patient_name",
      "age",
      "gender",
      "address",
      "mobile_no",
      "doctor_data",
      "payment_mode",
    ];

    const hasEmpty = requiredFields.some(
      (key) => !form[key] || form[key].toString().trim() === ""
    );

    if (hasEmpty || addedServices.length === 0) {
      return alert(
        "Please fill all required fields and add at least one service."
      );
    }

    const payloadForUpdate = {};

    if (JSON.stringify(vitals) !== JSON.stringify(initialData.vitals || {})) {
      payloadForUpdate.vitals = vitals;
    }

    if (currentPastHistory.length > 0) {
      payloadForUpdate.past_history = currentPastHistory;
    }

    if (form.notes !== "") {
      payloadForUpdate.notes = form.notes;
    }

    if (form.advise !== "") {
      payloadForUpdate.advice = form.advise;
    }

    if (
      JSON.stringify(examination) !==
      JSON.stringify(initialData.examination || {})
    ) {
      payloadForUpdate.examination = examination;
    }

    const formattedChiefComplaints = chiefComplaints.map((c) => ({
      id: c.id,
      duration: c.duration,
    }));

    if (
      JSON.stringify(formattedChiefComplaints) !==
      JSON.stringify(initialData.chief_complaints || [])
    ) {
      payloadForUpdate.chief_complaints = chiefComplaints.map((c) => ({
        complaints_data: c.id,
        duration: c.duration,
        optional: c.optional,
      }));
    }

    payloadForUpdate.suggested_diet = allDeitsuggestions.map((d) => d.trim());

    if (
      JSON.stringify(givenMedicine) !==
      JSON.stringify(initialData.given_medicine || [])
    ) {
      payloadForUpdate.given_medicine = givenMedicine.map((m) => ({
        medicine_data: m.id,
        quantity: Number(m.quantity),
        doses: m.doses,
        intake_type: m.intake,
      }));
    }

    if (form.advice?.trim() !== (initialData.advice || "").trim()) {
      payloadForUpdate.advice = form.advice;
    }

    if (form.next_visit?.trim() !== (initialData.next_visit || "").trim()) {
      payloadForUpdate.next_visit = form.next_visit;
    }

    if (diagnosisDetail.length > 0) {
      payloadForUpdate.diagnosis_detail = diagnosisDetail;
    }

    const idArray = addedServices?.map((s) => s.id);
    payloadForUpdate.service_id = idArray;
    payloadForUpdate.total_amount = totalAmount;

    const payloadForCreate = {
      ...form,
      sr_no: Number(form.sr_no),
      age: Number(form.age),
      doctor_data: Number(form.doctor_data),
      total_amount: totalAmount,
      service_id: addedServices.map((s) => s.id),
    };

    try {
      if (patchreq) {
        console.log(payloadForUpdate, "payload to patch the data");

        const id = patient?.id;
        await updateExistingOpd({ id, data: payloadForUpdate });
      } else {
        const res = await createNewOpd(payloadForCreate);
        console.log(res, "responnse of the create opd patient");
      }
      onBack();
    } catch (error) {
      console.error("Error adding OPD:", error);
      alert("Failed to add OPD. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Create a temporary updated form
    const updatedForm = {
      ...form,
      [name]: value,
    };

    // If number and unit are present, combine
    if (name === "numberOfDays" || name === "durationUnit") {
      const number = name === "numberOfDays" ? value : updatedForm.numberOfDays;
      const unit = name === "durationUnit" ? value : updatedForm.durationUnit;

      if (number && unit) {
        updatedForm.complaintDuration = `${number} ${unit}`;
      } else {
        updatedForm.complaintDuration = "";
      }
    }

    setForm(updatedForm);
  };

const calculateNextVisit = (type, num) => {
  const number = parseInt(num);
  if (isNaN(number) || number < 0) {
    setForm((prev) => ({
      ...prev,
      next_visit: null,
    }));
    return;
  }

  let nextDate = new Date();

  if (type === "days") nextDate = addDays(nextDate, number);
  else if (type === "weeks") nextDate = addWeeks(nextDate, number);
  else if (type === "months") nextDate = addMonths(nextDate, number);

  // Get formatted date and day name
  const formattedDate = format(nextDate, "yyyy-MM-dd");
  const dayName = format(nextDate, "EEEE"); // Full day name like "Thursday"

  // Final string like "2025-08-21 (Thursday) (7 days)"
  const finalValue = `${formattedDate} (${dayName}) (${number} ${type})`;

  setForm((prev) => ({
    ...prev,
    next_visit: finalValue,
  }));
};

  const [visitOffset, setVisitOffset] = useState("");

  const handleNumberChange = (e) => {
    const value = e.target.value;
    if (!value || /^[0-9\b]+$/.test(value)) {
      setVisitOffset(value);
      calculateNextVisit("days", value);
    }
  };

  if (services.length === 0 && doctors.length === 0) {
    return <Loader />;
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-white min-h-screen">
      <button
        type="button"
        onClick={() => onBack()}
        className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
      >
        <IoMdArrowRoundBack className="text-2xl" />
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold text-gray-800">Add OPD</h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Patient Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: "sr_no",
                placeholder: "Sr. No",
                type: "number",
                label: "Sr. No",
              },
              {
                name: "date",
                placeholder: "",
                type: "datetime-local",
                label: "Date",
              },
              {
                name: "patient_name",
                placeholder: "Patient Name",
                type: "text",
                label: "Paitent Name",
              },
              {
                name: "age",
                placeholder: "Age",
                type: "number",
                label: "Age",
              },
            ].map((field) => (
              <InputField
                key={field.name}
                name={field.name}
                placeholder={field.placeholder}
                type={field.type}
                value={form[field.name]}
                readOnly={isReadOnly || field.name === "date"}
                onChange={handleChange}
                label={field.label}
              />
            ))}

            {/* Select remains as is since it's not an input */}
            <div className="flex flex-col">
              <label htmlFor="gender" className="mb-1 text-sm text-gray-600">
                Gender
              </label>
              <select
                id="gender"
                name="gender"
                className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.gender}
                disabled={isReadOnly}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <InputField
              name="mobile"
              placeholder="Mobile No"
              label="Mobile No"
              value={form.mobile_no}
              readOnly={isReadOnly}
              inputMode="numeric"
              maxLength={10}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d{0,10}$/.test(value)) {
                  setForm((prev) => ({ ...prev, mobile_no: value }));
                }
              }}
            />

            <div className="md:col-span-2">
              <InputField
                name="address"
                placeholder="Address"
                label="Address"
                value={form.address}
                readOnly={isReadOnly}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Service Selection */}

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-8">
            <h3 className="text-2xl font-bold text-blue-700 mb-4 border-b pb-2">
              Service Selection
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              {/* Label and Select */}
              <div className="flex flex-col">
                <label
                  htmlFor="serviceSelect"
                  className="mb-1 text-sm font-medium text-gray-700"
                >
                  Select a Service
                </label>
                <select
                  id="serviceSelect"
                  value={selectedServiceId}
                  readOnly={isReadOnly}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm text-gray-800"
                >
                  <option value="">-- Choose Service --</option>
                  {services?.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.service_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price input (read-only) */}
              <InputField
                value={
                  services?.find((s) => s.id === parseInt(selectedServiceId))
                    ?.service_price || ""
                }
                readOnly
                placeholder="Price"
                className="bg-gray-100 text-gray-800 border border-gray-300 rounded-xl px-4 py-2"
              />

              {/* Add button */}
              <button
                type="button"
                onClick={handleAddService}
                className="bg-blue-600 hover:bg-blue-700 transition duration-200 text-white px-4 py-2 rounded-xl flex items-center justify-center w-full"
              >
                <AiOutlinePlus className="mr-1" /> Add Service
              </button>
            </div>

            {/* Selected Services */}
            {addedServices?.length > 0 && (
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  Selected Services
                </h4>

                <ul className="divide-y border border-gray-200 rounded-xl overflow-hidden">
                  {addedServices.map((s) => (
                    <li
                      key={s.id}
                      className="grid grid-cols-3 items-center p-3 bg-white hover:bg-gray-50 transition text-sm"
                    >
                      <span className="text-gray-700 truncate">
                        {s.service_name}
                      </span>
                      <span className="text-gray-700 text-center font-medium">
                        ₹{s.service_price}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveService(s.id)}
                        className="text-red-500 hover:text-red-600 transition justify-self-end"
                      >
                        <AiOutlineDelete />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Total */}
          {/* Total Amount Display */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-8">
            <h3 className="text-2xl font-bold text-blue-700 mb-4 border-b pb-2">
              Billing Summary
            </h3>

            <InputField
              value={`Total: ₹${totalAmount || patient?.total_amount || 0}`}
              readOnly
              className="w-full bg-gray-100 text-gray-700 mb-6"
            />

            {/* Doctor & Payment Selects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label
                  htmlFor="doctor_data"
                  className="mb-1 text-sm font-medium text-gray-700"
                >
                  Doctor
                </label>
                <select
                  name="doctor_data"
                  id="doctor_data"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm text-gray-800 bg-white"
                  value={form.doctor_data}
                  disabled={isReadOnly}
                  onChange={handleChange}
                >
                  <option value="">Select Doctor</option>
                  {doctors?.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.doctor_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="payment_mode"
                  className="mb-1 text-sm font-medium text-gray-700"
                >
                  Payment Mode
                </label>
                <select
                  id="payment_mode"
                  name="payment_mode"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm text-gray-800 bg-white"
                  value={form.payment_mode}
                  disabled={isReadOnly}
                  onChange={handleChange}
                >
                  <option value="">Select Payment Mode</option>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="upi">UPI</option>
                </select>
              </div>
            </div>
          </div>

          {isDoctor && (
            <>
              {/* Chief Complaints */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-8">
                {/* Section Heading */}
                <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
                  Chief Complaints
                </h3>

                {/* Input Row */}
                <div className="flex flex-wrap md:flex-nowrap gap-4 items-end mb-8">
                  {/* Complaint Input */}
                  <div className="w-full md:w-60">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Complaint Name
                    </label>
                    <InputField
                      type="text"
                      name="complaintInput"
                      onChange={handleComplaintInput}
                      value={form.complaintInput || ""}
                      placeholder="Type complaint..."
                      list="complaintSuggestions"
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <datalist id="complaintSuggestions">
                      {allComplaints.map((c) => (
                        <option key={c.id} value={c.name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Duration Input */}
                  <div className="w-full md:w-48">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duration
                    </label>
                    <InputField
                      name="complaintDuration"
                      placeholder="e.g., 4 Day / 4 Week"
                      value={complaintDurationInput}
                      onChange={handleComplaintDurationChange}
                      list="duration-suggestions"
                      type="text"
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <datalist id="duration-suggestions">
                      {["Hours", "Day", "Week", "Month", "Year"].map((unit) => {
                        const number = parseInt(complaintDurationInput);
                        return !isNaN(number) ? (
                          <option key={unit} value={`${number} ${unit}`} />
                        ) : null;
                      })}
                    </datalist>
                  </div>

                  {/* Opinion Input */}
                  <div className="w-full md:flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Severity (Optional)
                    </label>
                    <InputField
                      type="text"
                      name="opinionInput"
                      value={form.opinionInput || ""}
                      onChange={handleOpinionInput}
                      placeholder="Enter severity if needed..."
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Add Button */}
                  <div className="w-full md:w-auto">
                    <button
                      type="button"
                      onClick={handleAddComplaint}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition w-full md:w-auto flex items-center justify-center"
                    >
                      <AiOutlinePlus className="mr-1" /> Add
                    </button>
                  </div>
                </div>

                {/* Recently Added Complaints */}
                {selectedComplaints.length > 0 && (
                  <div className="mb-2">
                    <h4 className="text-lg font-semibold text-green-700 mb-3">
                      To Be Submitted
                    </h4>
                    <ul className="space-y-3">
                      {selectedComplaints.map((c, index) => (
                        <li
                          key={index}
                          className="flex flex-wrap md:flex-nowrap items-center justify-between bg-green-50 hover:bg-green-100 transition p-3 rounded-xl border border-green-200"
                        >
                          <div className="w-full md:w-1/3 text-sm truncate text-gray-700">
                            {c.name}
                          </div>
                          <div className="w-full md:w-1/4 text-sm text-center text-gray-700">
                            {c.duration}
                          </div>
                          <div className="w-full md:w-1/4 text-sm text-center text-gray-700">
                            {c.optional}
                          </div>
                          <div className="w-full md:w-auto text-right mt-2 md:mt-0">
                            <button
                              type="button"
                              onClick={() => handleRemoveComplaint(index)}
                              className="text-red-500 hover:text-red-600 transition"
                              title="Remove this entry"
                            >
                              <AiOutlineDelete />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <PastHistoryInput
                mode="opd"
                heading="Past History"
                complaintOptions={allHistory}
                opdPastHistory={previousPastHistory}
                addToCurrentPastHistory={addToCurrentPastHistory}
                opdCurrentPastHistory={currentPastHistory}
                removeCurrentPastHistoryOpd={removeCurrentPastHistoryOpd}
              />

              {/* Vitals */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-10">
                {/* Section Heading */}
                <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
                  Vitals
                </h3>

                {/* Basic Vital Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                  {["BP", "PR", "SPO", "Weight"].map((vital) => (
                    <div key={vital}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {vital}
                      </label>
                      <InputField
                        name={vital}
                        value={vitals[vital] || ""}
                        onChange={handleVitalsChange}
                        placeholder={vital}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                  ))}
                </div>

                {/* Sugar Section */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sugar
                  </label>
                  <div className="flex flex-wrap md:flex-nowrap items-end gap-4">
                    {/* Sugar Value Input */}
                    <InputField
                      name="SugarValue"
                      value={sugarValue}
                      onChange={(e) => setSugarValue(e.target.value)}
                      placeholder="e.g. 110"
                      className="w-full md:w-32 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    {/* Sugar Type Selector */}
                    <select
                      id="SugarType"
                      value={sugarType}
                      onChange={(e) => setSugarType(e.target.value)}
                      className="w-full md:w-32 border border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    >
                      <option value="">Type</option>
                      <option value="R">R</option>
                      <option value="P">P</option>
                      <option value="F">F</option>
                    </select>

                    {/* Add Button */}
                    <button
                      type="button"
                      onClick={handleAddSugar}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Sugar Entries List */}
                {vitals.Sugar?.length > 0 && (
                  <div className="mb-2">
                    <h4 className="text-lg font-semibold text-green-700 mb-3">
                      Sugar Entries
                    </h4>
                    <ul className="space-y-3">
                      {vitals.Sugar.map((entry, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition p-3 rounded-xl border border-green-200"
                        >
                          <span className="text-sm text-gray-800">{entry}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSugar(idx)}
                            className="text-red-500 hover:text-red-600 transition"
                            title="Remove this entry"
                          >
                            <AiOutlineDelete />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Examination */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-8">
                {/* Section Heading */}
                <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
                  Examination
                </h3>

                {/* Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {["RS", "CVS", "PA", "CNS", "opinion"].map((exam) => (
                    <div key={exam}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {exam === "opinion" ? "Others" : exam}
                      </label>
                      <InputField
                        name={exam}
                        value={examination[exam] || ""}
                        onChange={handleExaminationChange}
                        placeholder={exam === "opinion" ? "Others" : exam}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* diagonsis */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-10">
                {/* Header */}
                <div className="flex justify-between items-center border-b pb-3 mb-6">
                  <h3 className="text-2xl font-bold text-blue-700">
                    Diagnosis Details
                  </h3>
                </div>

                {/* Input Section */}
                <div className="grid grid-cols-1 gap-4">
                  {/* Diagnosis Input with Datalist */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Diagnosis
                    </label>
                    <InputField
                      name="diagnosis_data"
                      placeholder="e.g., Sepsis"
                      value={diagnosisInput}
                      onChange={handleChangeDiagnosis}
                      list="diagnosis-options"
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <datalist id="diagnosis-options">
                      {diagnosisList.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.diagnosis_name}
                        </option>
                      ))}
                    </datalist>
                  </div>
                </div>

                {/* Add Button */}
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleAddDiagnosis}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-2 rounded-xl transition"
                  >
                    + Add Diagnosis
                  </button>
                </div>

                {/* Recently Added */}
                {diagnosisDetail.length > 0 && (
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-green-700 mb-3">
                      Recently Added
                    </h4>
                    <ul className="space-y-3">
                      {diagnosisDetail.map((item, idx) => {
                        const name =
                          diagnosisList.find(
                            (d) => d.id === item.diagnosis_data
                          )?.diagnosis_name || item.diagnosis_data;

                        return (
                          <li
                            key={idx}
                            className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition p-3 rounded-xl border border-green-200"
                          >
                            <span className="text-sm text-gray-800">
                              {name}
                            </span>
                            <button
                              onClick={() => handleRemoveDiagnosis(idx)}
                              className="text-red-500 hover:text-red-600 text-sm font-medium transition"
                              type="button"
                            >
                              <AiOutlineDelete size={18} />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {/* Previously Saved */}
                {existingDiagnosisDetail.length > 0 && (
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">
                      Previous Diagnosis
                    </h4>
                    <ul className="space-y-3">
                      {existingDiagnosisDetail.map((item, idx) => {
                        const diagnosisId =
                          typeof item.diagnosis_data === "object"
                            ? item.diagnosis_data.id
                            : item.diagnosis_data;

                        const name =
                          diagnosisList.find((d) => d.id === diagnosisId)
                            ?.diagnosis_name ??
                          (typeof item.diagnosis_data === "string"
                            ? item.diagnosis_data
                            : "Unknown");

                        return (
                          <li
                            key={idx}
                            className="bg-gray-50 hover:bg-gray-100 transition p-3 rounded-xl border border-gray-200 text-sm text-gray-700"
                          >
                            {name}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {/* Medicines */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-8">
                <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
                  RX
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                  {/* Medicine Input with Suggestions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Medicine
                    </label>
                    <InputField
                      type="text"
                      name="medicineInput"
                      value={form.medicineInput || ""}
                      onChange={handleMedicineInput}
                      placeholder="Type medicine..."
                      list="medicineSuggestions"
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <datalist id="medicineSuggestions">
                      {allMedicine.map((m) => (
                        <option key={m.id} value={m.medicine_name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Quantity Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Quantity
                    </label>
                    <InputField
                      type="number"
                      name="medicineQty"
                      value={form.medicineQty || ""}
                      onChange={handleChange}
                      placeholder="Quantity"
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                  </div>

                  {/* Dose Input with Suggestions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Doses
                    </label>
                    <InputField
                      name="medicineDose"
                      value={form.medicineDose || ""}
                      onChange={handleChange}
                      placeholder="e.g., 0-1-0"
                      pattern="^\d{1,2}-\d{1,2}-\d{1,2}$"
                      list="doseSuggestions"
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <datalist id="doseSuggestions">
                      {[
                        "0-0-1",
                        "0-1-0",
                        "0-1-1",
                        "1-0-0",
                        "1-0-1",
                        "1-1-0",
                        "1-1-1",
                      ].map((dose) => (
                        <option key={dose} value={dose} />
                      ))}
                    </datalist>
                  </div>

                  {/* Meal Time Dropdown */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meal Time
                    </label>
                    <select
                      name="mealTime"
                      value={form.mealTime || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-gray-700"
                    >
                      <option value="">Select...</option>
                      <option value="before_meal">Before Meal</option>
                      <option value="after_meal">After Meal</option>
                    </select>
                  </div>

                  {/* Add Button */}
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={handleAddMedicine}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-semibold transition"
                    >
                      <AiOutlinePlus className="inline mr-1" /> Add
                    </button>
                  </div>
                </div>

                {/* List of Added Medicines */}
                <table className="w-full border-collapse border border-gray-200 rounded-xl overflow-hidden">
                  <thead className="bg-green-100">
                    <tr>
                      <th className="border border-gray-200 px-4 py-2 text-left">
                        Sr No.
                      </th>
                      <th className="border border-gray-200 px-4 py-2 text-left">
                        Type
                      </th>
                      <th className="border border-gray-200 px-4 py-2 text-left">
                        Medicine Name
                      </th>
                      <th className="border border-gray-200 px-4 py-2 text-left">
                        Doses
                      </th>
                      <th className="border border-gray-200 px-4 py-2 text-left">
                        Meal Time
                      </th>
                      <th className="border border-gray-200 px-4 py-2 text-left">
                        Quantity
                      </th>
                      <th className="border border-gray-200 px-4 py-2 text-left">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedMedicine.length > 0 ? (
                      selectedMedicine.map((m, index) => {
                        const doses = m.doses
                          ? m.doses.split("-").join("-")
                          : "N/A";
                        return (
                          <tr
                            key={index}
                            className="hover:bg-green-50 transition"
                          >
                            <td className="border border-gray-200 px-4 py-2">
                              {index + 1}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              {m.type || "N/A"}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              {m.name || "N/A"}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              {doses}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              {m.intake ? m.intake.replace("_", " ") : "N/A"}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              {m.quantity || "N/A"}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              <button
                                onClick={() => handleRemoveMedicine(index)}
                                className="text-red-500 hover:text-red-600 transition cursor-pointer"
                              >
                                <AiOutlineDelete size={18} />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan="7"
                          className="border border-gray-200 px-4 py-2 text-center text-gray-500"
                        >
                          No medicines selected
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Advise textarea */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-8">
                <h3 className="text-2xl font-bold text-blue-700 mb-4 border-b pb-2">
                  Advise
                </h3>

                <div className="flex flex-col">
                  <label
                    htmlFor="advice"
                    className="mb-1 text-sm font-medium text-gray-700"
                  >
                    Write your advise
                  </label>
                  <textarea
                    id="advice"
                    name="advise"
                    value={form.advise || ""}
                    onChange={handleChange}
                    placeholder="e.g., Take complete bed rest for 3 days..."
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm text-gray-800 resize-none"
                    rows={4}
                  />
                </div>
              </div>

              {/* deitry Advice and Next Visit */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Dietary Advice Section */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-blue-700 mb-4 border-b pb-2">
                    Dietary Advice
                  </h3>

                  {/* Input + Add Button */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <InputField
                      name="dietary_advice"
                      value={deitsuggestions}
                      onChange={handleDietInput}
                      placeholder="e.g., Avoid oily food"
                      className="w-full sm:w-auto flex-1"
                    />
                    <button
                      onClick={handleAddDiet}
                      type="button"
                      className="bg-blue-600 hover:bg-blue-700 transition duration-200 text-white px-4 py-2 rounded-md flex items-center gap-1"
                    >
                      <AiOutlinePlus />
                      Add
                    </button>
                  </div>

                  {/* Suggestions List */}
                  <ul className="divide-y rounded-xl overflow-hidden bg-gray-50 border border-gray-200">
                    {allDeitsuggestions.map((m, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center px-4 py-3 hover:bg-gray-100 transition"
                      >
                        <span className="text-gray-700 truncate pr-4 text-sm">
                          {m}
                        </span>
                        <button
                          onClick={() => handleRemoveDeit(index)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <AiOutlineDelete size={18} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Next Visit Section */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg flex flex-col gap-4">
                  <h3 className="text-2xl font-bold text-blue-700 mb-4 border-b pb-2">
                    Next Visit
                  </h3>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Next Visit In
                    </label>
                    <InputField
                      type="number"
                      name="visitOffset"
                      value={visitOffset}
                      onChange={handleNumberChange}
                      placeholder="Enter number"
                      min={0}
                      className="w-full"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => calculateNextVisit("days", visitOffset)}
                      className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
                    >
                      Days
                    </button>
                    <button
                      type="button"
                      onClick={() => calculateNextVisit("weeks", visitOffset)}
                      className="px-4 py-2 rounded-md bg-green-500 text-white hover:bg-green-600 transition"
                    >
                      Weeks
                    </button>
                    <button
                      type="button"
                      onClick={() => calculateNextVisit("months", visitOffset)}
                      className="px-4 py-2 rounded-md bg-purple-500 text-white hover:bg-purple-600 transition"
                    >
                      Months
                    </button>
                  </div>

                  {/* Read-Only Output */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Final Next Visit Date
                    </label>
                    <InputField
                      type="text"
                      name="next_visit"
                      value={form.next_visit || ""}
                      readOnly
                      placeholder="Next Visit Date"
                      className={`w-full bg-gray-100 text-gray-800  ${form.next_visit?.includes("Sunday") ? "text-red-700" : ""}`}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
          {/* Notes textarea */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-8">
            <h3 className="text-2xl font-bold text-blue-700 mb-4 border-b pb-2">
              Notes
            </h3>

            <div className="flex flex-col">
              <label
                htmlFor="notes"
                className="mb-1 text-sm font-medium text-gray-700"
              >
                Additional Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={form.notes || ""}
                onChange={handleChange}
                placeholder="e.g., Patient requested to review reports on next visit..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm text-gray-800 resize-none"
                rows={4}
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 transition duration-200 text-white font-semibold py-2 px-6 rounded-md shadow"
            >
              Add OPD
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOpdForm;
