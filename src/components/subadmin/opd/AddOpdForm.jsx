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
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import useDietSuggestionVM from "../../../viewmodels/sub admin/useDietVM.js";
import useVisitVM from "../../../viewmodels/useVisitVM.js";
import useOpinionVM from "../../../viewmodels/sub admin/useOpinionVM.js";

const AddOpdForm = ({
  onBack,
  patient,
  isReadOnly,
  isDoctor,
  patchreq,
  visit,
  heading,
  setVisits,
  visitEditData,
  showPatientInfo,
  reqType,
}) => {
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
  const { allDietSuggestion } = useDietSuggestionVM();
  const { createVisitData, updateVisitData } = useVisitVM();
  const { allOpinion } = useOpinionVM();
  const [open, setOpen] = useState(false);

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

  const [existingAdvices, setExistingAdvices] = useState([]); // similar to existingDiagnosisDetail
  const [existingNotes, setExistingNotes] = useState([]); // existing notes from API
  const [vitals, setVitals] = useState({});

  const [examination, setExamination] = useState({
    opinion: "",
    CNS: "CONSCIOUS",
    PA: "SOFT NON T",
    CVS: "S1 S2+",
    RS: "BL CLEAR",
  });

  const [selectedMedicine, setSelectedMedicine] = useState([]);

  useEffect(() => {
    if (!visit) {
      if (patient) {
        console.log(visitEditData, "data");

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
          nextVisit,
          adviced,
          suggested_diet,
          Note,
          past_history,
          chief_complaints,
          given_medicine,
          vitals,
          examination,
          diagnosis_detail,
        } = visitEditData ? visitEditData : patient;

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
          nextVisit: nextVisit[0]?.visit || "",
          advise: adviced || "",
          notes: Note || "",
        });

        if (chief_complaints?.length) {
          const flatComplaints = chief_complaints.map((c) => ({
            id: c.complaints_data.id,
            name: c.complaints_data.name,
            duration: c.duration,
            optional: c.optional,
          }));
          setSelectedComplaints(flatComplaints);
        }

        setVitals(vitals || {});

        setExamination(examination || {});

        if (given_medicine?.length) {
          const flattened = given_medicine.map((item) => ({
            id: item.medicine_data.id,
            name: item.medicine_data.medicine_name,
            quantity: item.quantity,
            doses: item.doses,
            intake: item.intake_type,
          }));
          setSelectedMedicine(flattened || []);
        }

        setAllDietSuggestions(suggested_diet || []);

        setExistingDiagnosisDetail(diagnosis_detail || []);
        setExistingAdvices(adviced || []);
        setExistingNotes(Note || []);
      }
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

    nextVisit: apiData?.nextVisit[0]?.visit || "",
  };

  //? passing the patient data to the form state

  // Complaints
  const [chiefComplaints, setChiefComplaints] = useState([]);
  const [selectedComplaints, setSelectedComplaints] = useState([]);

  const [givenMedicine, setGivenMedicine] = useState([]);

  const handleRemoveMedicine = (index) => {
    setSelectedMedicine((prev) => prev.filter((_, i) => i !== index));
  };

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

      console.log(selected, "<selected>");

      setSelectedMedicine((prev) => [
        ...prev,
        {
          id: selected.id,
          name: selected.medicine_name || selected.name,
          quantity: form.medicineQty,
          doses: form.medicineDose,
          intake: form.mealTime,
          type: selected.medicine_type,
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
  console.log(diagnosisDetail, existingDiagnosisDetail, "comparing data");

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

    if (showPatientInfo) {
      const hasEmpty = requiredFields.some(
        (key) => !form[key] || form[key].toString().trim() === ""
      );

      if (hasEmpty || addedServices.length === 0) {
        return alert(
          "Please fill all required fields and add at least one service."
        );
      }
    }

    const payloadForUpdate = {};

    if (visit) {
      payloadForUpdate.opd_data = patient?.id;
    }

    if (JSON.stringify(vitals) !== JSON.stringify(initialData.vitals || {})) {
      payloadForUpdate.vitals = vitals;
    }

    if (currentPastHistory.length > 0) {
      if (reqType === "updateVisit") {
        const data = previousPastHistory.map((d) => ({
          past_history_data: d.past_history_data.id,
          duration: d.duration,
        }));

        payloadForUpdate.past_history = [...data, ...currentPastHistory];
      } else {
        payloadForUpdate.past_history = currentPastHistory;
      }
    }

    if (existingNotes.length > 0 || addedNotes.length > 0) {
      payloadForUpdate.Note = [
        ...existingNotes
          .filter((n) => n.opinion_details_data)
          .map((n) => ({
            opinion_details_data:
              typeof n.opinion_details_data === "object"
                ? n.opinion_details_data.id
                : n.opinion_details_data,
          })),
        ...addedNotes
          .filter((n) => n.id)
          .map((n) => ({ opinion_details_data: n.id })),
      ];
    }

    if (addedAdvices.length > 0 || existingAdvices.length > 0) {
      const existing = existingAdvices
        .filter((a) => a.opinion_details_data?.id || a.opinion_details_data)
        .map((a) => ({
          opinion_details_data:
            typeof a.opinion_details_data === "object"
              ? a.opinion_details_data.id
              : a.opinion_details_data,
        }));

      const newlyAdded = addedAdvices
        .filter((a) => a.id)
        .map((a) => ({
          opinion_details_data: a.id,
        }));

      payloadForUpdate.adviced = [...existing, ...newlyAdded];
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
      payloadForUpdate.chief_complaints = (
        showPatientInfo ? chiefComplaints : selectedComplaints
      ).map((c) => ({
        complaints_data: c.id,
        duration: c.duration,
        optional: c.optional,
      }));
    }

    payloadForUpdate.suggested_diet = allDeitsuggestions
      .map((d) => {
        // handle both {id, name} objects and string values
        const name = typeof d === "string" ? d : d.name;

        // find matching diet by name
        const match = allDietSuggestion.find(
          (item) => item.name.toLowerCase() === name.toLowerCase()
        );

        return match ? match.id : null; // return id if found, else null
      })
      .filter((id) => id !== null); // remove nulls

    if (
      JSON.stringify(givenMedicine) !==
      JSON.stringify(initialData.given_medicine || [])
    ) {
      if (reqType === "updateVisit") {
        payloadForUpdate.given_medicine = selectedMedicine.map((m) => ({
          medicine_data: m.id,
          quantity: Number(m.quantity),
          doses: m.doses,
          intake_type: m.intake,
        }));
      } else {
        payloadForUpdate.given_medicine = givenMedicine.map((m) => ({
          medicine_data: m.id,
          quantity: Number(m.quantity),
          doses: m.doses,
          intake_type: m.intake,
        }));
      }
    }

    if (form.advice?.trim() !== (initialData.advice || "").trim()) {
      payloadForUpdate.advice = form.advice;
    }

    if (form.nextVisit?.trim() !== (initialData.nextVisit || "").trim()) {
      payloadForUpdate.nextVisit = [{ visit: form.nextVisit }];
    }

    if (diagnosisDetail.length > 0) {
      if (reqType === "updateVisit") {
        const data = existingDiagnosisDetail.map((d) => ({
          diagnosis_data: d.diagnosis_data.id,
        }));
        payloadForUpdate.diagnosis_detail = [...diagnosisDetail, ...data];
      } else {
        payloadForUpdate.diagnosis_detail = diagnosisDetail;
      }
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
    console.log("working", reqType);

    async function handleRequest(reqType, payloadForUpdate) {
      switch (reqType) {
        case "createVisit": {
          const res = await createVisitData(payloadForUpdate);
          console.log(res.data, "res on creating data visit");
          setVisits((prev) => [...prev, res.data]);
          break;
        }

        case "updateVisit": {
          const res = await updateVisitData(visitEditData.id, payloadForUpdate);
          console.log(res, "res for the visit patch");
          setVisits((prev) => prev.map((d) => (d.id === res.id ? res : prev)));
          break;
        }

        case "updateOpd": {
          const id = patient?.id;
          await updateExistingOpd({ id, data: payloadForUpdate });
          break;
        }

        case "createOpd": {
          const res = await createNewOpd(payloadForCreate);
          console.log(res, "responnse of the create opd patient");
          break;
        }

        default:
          break;
      }
    }

    try {
      handleRequest(reqType, payloadForUpdate);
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
        nextVisit: null,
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
      nextVisit: finalValue,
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

  const [addedAdvices, setAddedAdvices] = useState([]);

  const handleAddAdvice = () => {
    const adviceText = form.adviceInput?.trim();
    if (!adviceText) return;

    const match = allOpinion.find(
      (item) => item.opinion_name.toLowerCase() === adviceText.toLowerCase()
    );

    // prevent duplicates
    if (
      addedAdvices.some(
        (a) => a.name.toLowerCase() === adviceText.toLowerCase()
      )
    ) {
      alert("This advice is already added.");
      return;
    }

    const newAdvice = {
      name: adviceText,
      id: match ? match.id : null,
    };

    setAddedAdvices((prev) => [...prev, newAdvice]);
    setForm((prev) => ({ ...prev, adviceInput: "" }));
  };

  const handleRemoveAdvice = (index) => {
    setAddedAdvices((prev) => prev.filter((_, i) => i !== index));
  };

  const [addedNotes, setAddedNotes] = useState([]); // newly added notes

  // ---- Handlers ----
  const handleAddNote = () => {
    if (!form.notesInput.trim()) return;

    // Find ID from allOpinion list
    const selected = allOpinion.find(
      (o) => o.opinion_name.toLowerCase() === form.notesInput.toLowerCase()
    );

    const newNote = selected
      ? { id: selected.id, name: selected.opinion_name }
      : { name: form.notesInput.trim() };

    setAddedNotes((prev) => [...prev, newNote]);
    setForm((prev) => ({ ...prev, notesInput: "" }));
  };

  const handleRemoveNote = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this note?"
    );
    if (confirmDelete) {
      setAddedNotes((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleRemoveExistingNote = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this existing note?"
    );
    if (confirmDelete) {
      setExistingNotes((prev) => prev.filter((_, i) => i !== index));
    }
  };

  if (services.length === 0 && doctors.length === 0) {
    return <Loader />;
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-gray-100 min-h-screen">
      <div className="flex items-center gap-4 mb-6 sticky top-0 bg-gray-100 z-10 py-4">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => onBack()}
          className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          {" "}
          <IoMdArrowRoundBack className="text-2xl" />{" "}
        </button>

        {/* Title */}
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">
          {heading}
        </h2>
      </div>

      <div className="max-w-6xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Patient Info */}
          {showPatientInfo && (
            <div className="bg-white rounded-lg shadow border border-gray-200">
              {/* Dropdown Header */}
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="cursor-pointer w-full flex justify-between items-center px-4 py-2 text-left font-medium text-gray-700 hover:bg-gray-100 rounded-t-lg transition"
              >
                <span>Patient Information</span>
                {open ? <FaAngleUp size={18} /> : <FaAngleDown size={18} />}
              </button>

              {/* Dropdown Content */}
              {open && (
                <div className="p-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
                        label: "Patient Name",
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

                    {/* Gender */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="gender"
                        className="mb-1 text-sm font-semibold"
                      >
                        Gender
                      </label>
                      <select
                        id="gender"
                        name="gender"
                        className="bg-white input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={form.gender}
                        disabled={isReadOnly}
                        onChange={handleChange}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>

                    {/* Mobile */}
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

                    {/* Address */}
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
                </div>
              )}
            </div>
          )}

          {/* Service Selection */}
          {showPatientInfo && (
            <h3 className="font-semibold mb-1">Service Selection</h3>
          )}
          {showPatientInfo && (
            <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-4 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                {/* Label + Select */}
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="serviceSelect"
                    className="text-sm font-medium text-gray-600"
                  >
                    Select a Service
                  </label>
                  <select
                    id="serviceSelect"
                    value={selectedServiceId}
                    readOnly={isReadOnly}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 transition text-sm text-gray-800"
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
                  className="bg-gray-100 text-gray-800 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />

                {/* Add button */}
                <button
                  type="button"
                  onClick={handleAddService}
                  className="cursor-pointer bg-blue-600 hover:bg-blue-700 transition text-white px-3 py-2 rounded-lg flex items-center justify-center text-sm"
                >
                  <AiOutlinePlus className="mr-1" /> Add Service
                </button>
              </div>

              {/* Selected Services */}
              {addedServices?.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-sm font-semibold text-gray-800">
                    Selected Services
                  </h4>

                  <ul className="divide-y border border-gray-200 rounded-lg overflow-hidden">
                    {addedServices.map((s) => (
                      <li
                        key={s.id}
                        className="grid grid-cols-3 items-center p-2 bg-white hover:bg-gray-50 transition text-sm"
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
          )}

          {/* Total */}
          {/* Total Amount Display */}
          {/* Section Heading */}
          {showPatientInfo && (
            <h3 className="font-medium mb-1">Billing Summary</h3>
          )}
          {showPatientInfo && (
            <div className="bg-white p-3 rounded-md  shadow-lg">
              {/* Total Amount */}
              <div className="mb-4">
                <label className="text-xs text-gray-500 mb-0.5 block">
                  Total
                </label>
                <InputField
                  value={`₹${totalAmount || patient?.total_amount || 0}`}
                  readOnly
                  className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm 
                 bg-gray-100 text-gray-700"
                />
              </div>

              {/* Doctor & Payment Mode */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Doctor */}
                <div className="flex flex-col">
                  <label
                    htmlFor="doctor_data"
                    className="text-xs text-gray-500 mb-0.5"
                  >
                    Doctor
                  </label>
                  <select
                    name="doctor_data"
                    id="doctor_data"
                    value={form.doctor_data}
                    disabled={isReadOnly}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm 
                   bg-white text-gray-700 focus:outline-none focus:ring-1 
                   focus:ring-blue-400"
                  >
                    <option value="">Select Doctor</option>
                    {doctors?.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.doctor_name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment Mode */}
                <div className="flex flex-col">
                  <label
                    htmlFor="payment_mode"
                    className="text-xs text-gray-500 mb-0.5"
                  >
                    Payment Mode
                  </label>
                  <select
                    id="payment_mode"
                    name="payment_mode"
                    value={form.payment_mode}
                    disabled={isReadOnly}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm 
                   bg-white text-gray-700 focus:outline-none focus:ring-1 
                   focus:ring-blue-400"
                  >
                    <option value="">Select Payment Mode</option>
                    <option value="cash">Cash</option>
                    <option value="card">Card</option>
                    <option value="upi">UPI</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {isDoctor && (
            <>
              {/* Chief Complaints */}
              {/* Section Heading */}
              <h3 className="text-base font-medium mb-1">Chief Complaints</h3>
              <div className="bg-white p-3 rounded-md shadow-lg">
                {/* Input Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end mb-4">
                  {/* Complaint Input */}
                  <div>
                    <label className="text-xs text-gray-500 mb-0.5 block">
                      Complaint
                    </label>
                    <InputField
                      type="text"
                      name="complaintInput"
                      onChange={handleComplaintInput}
                      value={form.complaintInput || ""}
                      placeholder="Type complaint..."
                      list="complaintSuggestions"
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm 
        focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                    <datalist id="complaintSuggestions">
                      {allComplaints.map((c) => (
                        <option key={c.id} value={c.name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Duration Input */}
                  <div>
                    <label className="text-xs text-gray-500 mb-0.5 block">
                      Duration
                    </label>
                    <InputField
                      name="complaintDuration"
                      placeholder="e.g. 4 Day"
                      value={complaintDurationInput}
                      onChange={handleComplaintDurationChange}
                      list="duration-suggestions"
                      type="text"
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm 
        focus:outline-none focus:ring-1 focus:ring-blue-400"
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

                  {/* Severity Input */}
                  <div>
                    <label className="text-xs text-gray-500 mb-0.5 block">
                      Severity (Optional)
                    </label>
                    <InputField
                      type="text"
                      name="opinionInput"
                      value={form.opinionInput || ""}
                      onChange={handleOpinionInput}
                      placeholder="Enter severity..."
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm 
        focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>

                  {/* Add Button */}
                  <div>
                    <button
                      type="button"
                      onClick={handleAddComplaint}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 text-sm 
        rounded-md font-medium transition w-full flex items-center justify-center"
                    >
                      <AiOutlinePlus className="mr-1" /> Add
                    </button>
                  </div>
                </div>

                {/* Recently Added Complaints */}
                {selectedComplaints.length > 0 && (
                  <div className="mt-3">
                    <h4 className="text-sm font-medium text-green-600 mb-2">
                      To Be Submitted
                    </h4>
                    <ul className="space-y-1">
                      {selectedComplaints.map((c, index) => (
                        <li
                          key={index}
                          className="flex flex-wrap md:flex-nowrap items-center justify-between
            bg-green-50 hover:bg-green-100 px-2 py-1 rounded-md
            border border-green-200 text-sm"
                        >
                          <div className="w-full md:w-1/3 truncate text-gray-700">
                            {c.name}
                          </div>
                          <div className="w-full md:w-1/4 text-center text-gray-700">
                            {c.duration}
                          </div>
                          <div className="w-full md:w-1/4 text-center text-gray-700">
                            {c.optional}
                          </div>
                          <div className="w-full md:w-auto text-right mt-1 md:mt-0">
                            <button
                              type="button"
                              onClick={() => handleRemoveComplaint(index)}
                              className="text-red-500 hover:text-red-600"
                              title="Remove"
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
              {/* Section Heading */}
              <h3 className="font-semibold mb-1">Vitals</h3>
              <div className="bg-white p-3 rounded-lg shadow-lg">
                {/* Basic Vital Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-6 gap-2">
                  {["BP", "PR", "SPO2", "Weight"].map((vital) => (
                    <div key={vital} className="flex flex-col">
                      <label className="text-xs text-gray-500 mb-0.5">
                        {vital}
                      </label>
                      <InputField
                        name={vital}
                        value={vitals[vital] || ""}
                        onChange={handleVitalsChange}
                        placeholder={vital}
                        className="w-full border border-gray-300 bg-white rounded-md 
            px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    </div>
                  ))}

                  {/* Sugar Section */}
                  <div className="flex flex-col col-span-2">
                    <label className="text-xs text-gray-500 mb-0.5">
                      Sugar
                    </label>
                    <div className="flex items-center gap-2">
                      {/* Sugar Value Input */}
                      <InputField
                        name="SugarValue"
                        value={sugarValue}
                        onChange={(e) => setSugarValue(e.target.value)}
                        placeholder="e.g. 110"
                        className="w-full border border-gray-300 bg-white rounded-md 
            px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />

                      {/* Sugar Type Selector */}
                      <select
                        id="SugarType"
                        value={sugarType}
                        onChange={(e) => setSugarType(e.target.value)}
                        className="w-20 border border-gray-300 bg-white rounded-md 
            px-2 py-1 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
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
                        className="bg-blue-600 hover:bg-blue-700 text-white 
            px-3 py-1 text-sm rounded-md font-medium transition"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>

                {/* Sugar Entries List */}
                {vitals.Sugar?.length > 0 && (
                  <div className="mt-3">
                    <h4 className="text-xs font-medium text-gray-600 mb-1">
                      Sugar Entries
                    </h4>
                    <ul className="divide-y border border-gray-200 rounded-md overflow-hidden text-sm">
                      {vitals.Sugar.map((entry, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between px-2 py-1 hover:bg-gray-50 transition"
                        >
                          <span className="text-gray-700">{entry}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSugar(idx)}
                            className="text-red-500 hover:text-red-600"
                            title="Remove"
                          >
                            <AiOutlineDelete />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {console.log(examination, "examination data")}

              {/* Examination */}
              <h3 className="m-0 font-semibold mb-1">Examination</h3>
              <div className="bg-white p-3 rounded-lg shadow-lg">
                {/* Section Heading */}

                {/* Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                  {["RS", "CVS", "PA", "CNS", "opinion"].map((exam) => (
                    <div key={exam} className="flex flex-col">
                      {/* Compact Input */}
                      <InputField
                        name={exam}
                        value={examination[exam]}
                        onChange={handleExaminationChange}
                        placeholder={exam === "opinion" ? "Others" : exam}
                        className="w-full border border-gray-300 rounded-md bg-white 
          px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                        label={exam === "opinion" ? "Others" : exam}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* diagonsis */}
              <h3 className="m-0 font-semibold mb-1">Diagnosis Details</h3>
              <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
                {/* <div className="flex justify-between items-center border-b pb-2 mb-4">
                  </div> */}
                <div className="flex items-end gap-3">
                  {/* Diagnosis Input */}
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Diagnosis
                    </label>
                    <InputField
                      name="diagnosis_data"
                      placeholder="e.g., Sepsis"
                      value={diagnosisInput}
                      onChange={handleChangeDiagnosis}
                      list="diagnosis-options"
                      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                    />
                    <datalist id="diagnosis-options">
                      {diagnosisList.map((d) => (
                        <option key={d.id} value={d.diagnosis_name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Add Button */}
                  <div>
                    <button
                      type="button"
                      onClick={handleAddDiagnosis}
                      className="min-w-[140px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
                    >
                      + Add Diagnosis
                    </button>
                  </div>
                </div>

                {diagnosisDetail.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-green-700 mb-2">
                      Recently Added
                    </h4>
                    <ul className="space-y-2">
                      {diagnosisDetail.map((item, idx) => {
                        const name =
                          diagnosisList.find(
                            (d) => d.id === item.diagnosis_data
                          )?.diagnosis_name || item.diagnosis_data;

                        return (
                          <li
                            key={idx}
                            className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition px-3 py-1.5 rounded-lg border border-green-200 text-sm"
                          >
                            <span className="text-gray-800">{name}</span>
                            <button
                              onClick={() => handleRemoveDiagnosis(idx)}
                              className="text-red-500 hover:text-red-600 transition"
                              type="button"
                            >
                              <AiOutlineDelete size={16} />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {existingDiagnosisDetail.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Previous Diagnosis
                    </h4>
                    <ul className="space-y-2">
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
                            className="bg-gray-50 hover:bg-gray-100 transition px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700"
                          >
                            {name}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {/* RX */}
              <h3 className="font-semibold mb-1">RX</h3>
              <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
                {/* Header */}

                {/* Input Section */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
                  {/* Medicine Input */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Medicine
                    </label>
                    <InputField
                      type="text"
                      name="medicineInput"
                      value={form.medicineInput || ""}
                      onChange={handleMedicineInput}
                      placeholder="Type medicine..."
                      list="medicineSuggestions"
                      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                    />
                    <datalist id="medicineSuggestions">
                      {allMedicine.map((m) => (
                        <option key={m.id} value={m.medicine_name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Quantity Input */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Quantity
                    </label>
                    <InputField
                      type="number"
                      name="medicineQty"
                      value={form.medicineQty || ""}
                      onChange={handleChange}
                      placeholder="Qty"
                      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>

                  {/* Dose Input */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Doses
                    </label>
                    <InputField
                      name="medicineDose"
                      value={form.medicineDose || ""}
                      onChange={handleChange}
                      placeholder="e.g., 0-1-0"
                      pattern="^\d{1,2}-\d{1,2}-\d{1,2}$"
                      list="doseSuggestions"
                      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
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
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Meal Time
                    </label>
                    <select
                      name="mealTime"
                      value={form.mealTime || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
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
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
                    >
                      <AiOutlinePlus className="inline mr-1" /> Add
                    </button>
                  </div>
                </div>

                {/* Medicines Table */}
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200 rounded-lg text-sm">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        {[
                          "Sr No.",
                          "Type",
                          "Medicine",
                          "Doses",
                          "Meal Time",
                          "Qty",
                          "Action",
                        ].map((h) => (
                          <th
                            key={h}
                            className="border border-gray-200 px-3 py-2 text-left text-xs font-medium"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {console.log(selectedMedicine, "this is data")}
                      {selectedMedicine.length > 0 ? (
                        selectedMedicine.map((m, index) => (
                          <tr
                            key={index}
                            className="hover:bg-gray-50 transition"
                          >
                            <td className="border px-3 py-1.5">{index + 1}</td>
                            <td className="border px-3 py-1.5">
                              {m.type || "N/A"}
                            </td>
                            <td className="border px-3 py-1.5">
                              {m.name || "N/A"}
                            </td>
                            <td className="border px-3 py-1.5">
                              {m.doses || "N/A"}
                            </td>
                            <td className="border px-3 py-1.5">
                              {m.intake ? m.intake.replace("_", " ") : "N/A"}
                            </td>
                            <td className="border px-3 py-1.5">
                              {m.quantity || "N/A"}
                            </td>
                            <td className="border px-3 py-1.5 text-center">
                              <button
                                onClick={() => handleRemoveMedicine(index)}
                                className="text-red-500 hover:text-red-600 transition"
                              >
                                <AiOutlineDelete size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={7}
                            className="border px-3 py-2 text-center text-gray-500 text-sm"
                          >
                            No medicines selected
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Advise Section */}
              <h3 className="m-0 font-semibold mb-1">Advise</h3>
              <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
                <div className="flex items-end gap-3">
                  {/* Advice Input */}
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Advice
                    </label>
                    <InputField
                      name="adviceInput"
                      placeholder="e.g., Bring old records"
                      value={form.adviceInput || ""}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          adviceInput: e.target.value,
                        }))
                      }
                      list="advice-options"
                      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                    />
                    <datalist id="advice-options">
                      {allOpinion.map((o) => (
                        <option key={o.id} value={o.opinion_name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Add Button */}
                  <div>
                    <button
                      type="button"
                      onClick={handleAddAdvice}
                      className="min-w-[140px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
                    >
                      + Add Advice
                    </button>
                  </div>
                </div>

                {/* Recently Added Advices */}
                {addedAdvices.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-green-700 mb-2">
                      To Be Submitted
                    </h4>
                    <ul className="space-y-2">
                      {addedAdvices.map((item, idx) => {
                        const name = item.name;
                        return (
                          <li
                            key={idx}
                            className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition px-3 py-1.5 rounded-lg border border-green-200 text-sm"
                          >
                            <span className="text-gray-800">{name}</span>
                            <button
                              onClick={() => handleRemoveAdvice(idx)}
                              className="text-red-500 hover:text-red-600 transition"
                              type="button"
                            >
                              <AiOutlineDelete size={16} />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {/* Existing Advices */}
                {/* {existingAdvices.length > 0 && (
    <div className="mt-4">
      <h4 className="text-sm font-semibold text-gray-700 mb-2">
        Previous Advices
      </h4>
      <ul className="space-y-2">
        {existingAdvices.map((item, idx) => {
          const adviceId =
            typeof item.opinion_details_data === "object"
              ? item.opinion_details_data.id
              : item.opinion_details_data;

          const name =
            allOpinion.find((o) => o.id === adviceId)?.opinion_name ??
            (typeof item.opinion_details_data === "string"
              ? item.opinion_details_data
              : "Unknown");

          return (
            <li
              key={idx}
              className="bg-gray-50 hover:bg-gray-100 transition px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700"
            >
              {name}
            </li>
          );
        })}
      </ul>
    </div>
  )} */}

                {existingAdvices.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Previous Advices
                    </h4>
                    <ul className="space-y-2">
                      {existingAdvices.map((item, idx) => {
                        const adviceId =
                          typeof item.opinion_details_data === "object"
                            ? item.opinion_details_data.id
                            : item.opinion_details_data;

                        const name =
                          allOpinion.find((o) => o.id === adviceId)
                            ?.opinion_name ??
                          (typeof item.opinion_details_data === "string"
                            ? item.opinion_details_data
                            : "Unknown");

                        const handleDelete = () => {
                          const confirmDelete = window.confirm(
                            `Are you sure you want to remove this advice: "${name}"?`
                          );
                          if (confirmDelete) {
                            setExistingAdvices((prev) =>
                              prev.filter((_, index) => index !== idx)
                            );
                          }
                        };

                        return (
                          <li
                            key={idx}
                            className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700"
                          >
                            <span className="truncate">{name}</span>
                            <button
                              type="button"
                              onClick={handleDelete}
                              className="text-red-500 hover:text-red-600 transition"
                              title="Delete Advice"
                            >
                              <AiOutlineDelete size={16} />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {/* deitry Advice and Next Visit */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Dietary Advice Section */}
                <div>
                  <h3 className="font-semibold mb-1">Dietary Advice</h3>
                  <div className="bg-white border border-gray-200 shadow-lg rounded-xl p-4 flex flex-col gap-4">
                    {/* Input + Add Button */}
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        name="dietary_advice"
                        value={deitsuggestions}
                        onChange={handleDietInput}
                        placeholder="e.g., Avoid oily food"
                        list="diet-options"
                        className="flex-1 min-w-[200px] px-3 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      {allDietSuggestion.length > 0 && (
                        <datalist id="diet-options">
                          {allDietSuggestion.map((d) => (
                            <option key={d.id} value={d.name} />
                          ))}
                        </datalist>
                      )}
                      <button
                        onClick={handleAddDiet}
                        type="button"
                        className="bg-blue-600 hover:bg-blue-700 transition text-white px-3 py-2 rounded-lg text-sm flex items-center gap-1"
                      >
                        <AiOutlinePlus size={16} />
                        Add
                      </button>
                    </div>

                    {/* Suggestions List */}
                    <ul className="divide-y rounded-lg overflow-hidden bg-gray-50 border border-gray-200">
                      {allDeitsuggestions.map((m, index) => (
                        <li
                          key={index}
                          className="flex justify-between items-center px-3 py-2 hover:bg-gray-100 transition"
                        >
                          <span className="text-gray-700 truncate pr-3 text-sm">
                            {m.name || m}
                          </span>
                          <button
                            onClick={() => handleRemoveDeit(index)}
                            className="text-red-500 hover:text-red-600"
                          >
                            <AiOutlineDelete size={16} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Next Visit Section */}
                <div>
                  <h3 className="font-semibold mb-1">Next Visit</h3>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-4 shadow-lg">
                    {/* Input: Next Visit In */}
                    <div>
                      <label className="text-sm font-medium text-gray-600 mb-1 block">
                        Next Visit In
                      </label>
                      <InputField
                        type="number"
                        name="visitOffset"
                        value={visitOffset}
                        onChange={handleNumberChange}
                        placeholder="Enter number"
                        min={0}
                        className="w-full text-sm"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => calculateNextVisit("days", visitOffset)}
                        className="px-3 py-1.5 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600 transition"
                      >
                        Days
                      </button>
                      <button
                        type="button"
                        onClick={() => calculateNextVisit("weeks", visitOffset)}
                        className="px-3 py-1.5 rounded-lg bg-green-500 text-white text-sm hover:bg-green-600 transition"
                      >
                        Weeks
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          calculateNextVisit("months", visitOffset)
                        }
                        className="px-3 py-1.5 rounded-lg bg-purple-500 text-white text-sm hover:bg-purple-600 transition"
                      >
                        Months
                      </button>
                    </div>

                    {/* Read-Only Output */}
                    <div>
                      <label className="text-sm font-medium text-gray-600 mb-1 block">
                        Final Next Visit Date
                      </label>
                      <InputField
                        type="text"
                        name="nextVisit"
                        value={form.nextVisit || ""}
                        readOnly
                        placeholder="Next Visit Date"
                        className={`w-full text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 ${
                          form.nextVisit?.includes("Sunday")
                            ? "text-red-600 font-medium"
                            : ""
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
          {/* comment out becuse it was removed */}
          {/* Notes textarea */}
          {patchreq && (
            <div>
              {/* Notes Section */}
              <h3 className="text-base font-medium mb-1">Notes</h3>
              <div className="bg-white p-3 rounded-md shadow-lg">
                {/* Input Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end mb-4">
                  {/* Notes Input */}
                  <div className="md:col-span-3">
                    <label className="text-xs text-gray-500 mb-0.5 block">
                      Notes
                    </label>
                    <InputField
                      type="text"
                      name="notesInput"
                      value={form.notesInput || ""}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          notesInput: e.target.value,
                        }))
                      }
                      placeholder="Type note..."
                      list="notesSuggestions"
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm 
        focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                    <datalist id="notesSuggestions">
                      {allOpinion.map((item) => (
                        <option key={item.id} value={item.opinion_name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Add Button */}
                  <div>
                    <button
                      type="button"
                      onClick={handleAddNote}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 text-sm 
        rounded-md font-medium transition w-full flex items-center justify-center"
                    >
                      <AiOutlinePlus className="mr-1" /> Add
                    </button>
                  </div>
                </div>

                {/* Recently Added Notes */}
                {addedNotes.length > 0 && (
                  <div className="mt-3">
                    <h4 className="text-sm font-medium text-green-600 mb-2">
                      To Be Submitted
                    </h4>
                    <ul className="space-y-1">
                      {addedNotes.map((n, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-between bg-green-50 hover:bg-green-100 
            px-2 py-1 rounded-md border border-green-200 text-sm"
                        >
                          <div className="truncate text-gray-700">{n.name}</div>
                          <button
                            type="button"
                            onClick={() => handleRemoveNote(index)}
                            className="text-red-500 hover:text-red-600"
                            title="Remove"
                          >
                            <AiOutlineDelete />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Existing Notes */}
                {existingNotes.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Previous Notes
                    </h4>
                    <ul className="space-y-2">
                      {existingNotes.map((item, idx) => {
                        const noteId =
                          typeof item.opinion_details_data === "object"
                            ? item.opinion_details_data.id
                            : item.opinion_details_data;

                        const name =
                          allOpinion.find((o) => o.id === noteId)
                            ?.opinion_name ??
                          (typeof item.opinion_details_data === "string"
                            ? item.opinion_details_data
                            : "Unknown");

                        return (
                          <li
                            key={idx}
                            className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition 
              px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700"
                          >
                            <span className="truncate">{name}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveExistingNote(idx)}
                              className="text-red-500 hover:text-red-600 transition"
                              title="Delete Note"
                            >
                              <AiOutlineDelete size={16} />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className=" cursor-pointer bg-green-600 hover:bg-green-700 transition duration-200 text-white font-semibold py-2 px-6 rounded-md shadow"
            >
              {heading}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOpdForm;
