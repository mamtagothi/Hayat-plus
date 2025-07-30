import { useState, useEffect } from "react";
import { AiOutlinePlus, AiOutlineDelete } from "react-icons/ai";
import { useOpdViewModel } from "../../../viewmodels/sub admin/useOpdVM";
import Loader from "../../Loader";
import InputField from "../input";
import { IoMdArrowRoundBack } from "react-icons/io";
import useMedicineVM from "../../../viewmodels/sub admin/useMedicineVM.js";
import useComplaintVM from "../../../viewmodels/sub admin/useComplaintVM.js";
import { addDays, addMonths, addWeeks, format } from "date-fns";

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

  const [form, setForm] = useState({
    sr_no: "",
    date: "",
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
      } = patient;

      setAddedServices(service_id || []);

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
        advice: advice || "",
      });

      if (patient?.chief_complaints?.length) {
        const flatComplaints = patient.chief_complaints.map((c) => ({
          id: c.complaints_data.id,
          name: c.complaints_data.name,
          duration: c.duration,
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
        }));
        setSelectedMedicine(flattened || []);
      }

      setAllDietSuggestions(suggested_diet || []);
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
  console.log(patient, chiefComplaints);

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
      };

      setSelectedComplaints((prev) => [...prev, complaintData]);
      setChiefComplaints((prev) => [...prev, complaintData]);
      setForm((prev) => ({
        ...prev,
        complaintInput: "",
        complaintDuration: "",
      }));
    } else {
      // alert("Please select a valid complaint and duration.");
    }
  };

  const handleRemoveComplaint = (index) => {
    setSelectedComplaints((prev) => prev.filter((_, i) => i !== index));
  };

  const [vitals, setVitals] = useState({});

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

        console.log(selected, "from which i render list");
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
        },
      ]);

      setSelectedMedicine((prev) => [
        ...prev,
        {
          id: selected.id,
          name: selected.medicine_name || selected.name,
          quantity: form.medicineQty,
          doses: form.medicineDose,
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
      }));
    }

    if (form.advice?.trim() !== (initialData.advice || "").trim()) {
      payloadForUpdate.advice = form.advice;
    }

    if (form.next_visit?.trim() !== (initialData.next_visit || "").trim()) {
      payloadForUpdate.next_visit = form.next_visit;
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
        const id = patient?.id;
        console.log("calling updateExistingOpd with id:", id, payloadForUpdate);
        await updateExistingOpd({ id, data: payloadForUpdate });
      } else {
        const res = await createNewOpd(payloadForCreate);
      }
      onBack();
      console.log(payloadForCreate, "OPD payload");
      console.log(form, "form data");
    } catch (error) {
      console.error("Error adding OPD:", error);
      alert("Failed to add OPD. Please try again.");
    }
  };

  //? copy paste section ends here

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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

    const formatted = format(nextDate, "yyyy-MM-dd");
    setForm((prev) => ({
      ...prev,
      next_visit: formatted,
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
                readOnly={isReadOnly}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            {/* Label and Select */}
            <div className="flex flex-col">
              <label
                htmlFor="serviceSelect"
                className="mb-1 text-sm text-gray-600"
              >
                Service
              </label>
              <select
                id="serviceSelect"
                value={selectedServiceId}
                readOnly={isReadOnly}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Service</option>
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
              className="bg-gray-100 text-gray-700"
            />

            {/* Add button */}
            <button
              type="button"
              onClick={handleAddService}
              className="bg-blue-600 hover:bg-blue-700 transition duration-200 text-white px-4 py-2 rounded-md flex items-center justify-center"
            >
              <AiOutlinePlus className="mr-1" /> Add
            </button>
          </div>

          {/* Selected Services */}
          <div className="mt-4">
            <h4 className="font-semibold text-lg mb-2">Selected Services</h4>

            <ul className="divide-y border rounded-md overflow-hidden">
              {addedServices?.map((s) => (
                <li
                  key={s.id}
                  className="grid grid-cols-3 items-center p-3 bg-white hover:bg-gray-50 transition"
                >
                  <span className="text-gray-700 truncate">
                    {s.service_name}
                  </span>
                  <span className="text-gray-700 text-center">
                    ₹{s.service_price}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveService(s.id)}
                    className={`text-red-500 hover:text-red-600 transition justify-self-end`}
                  >
                    <AiOutlineDelete />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Total */}
          <InputField
            value={`Total: ₹${totalAmount || patient?.total_amount || 0}`}
            readOnly
            className="w-full bg-gray-100 text-gray-700"
          />

          {/* Doctor & Payment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Selects remain as is */}
            <div className="flex flex-col">
              <label
                htmlFor="doctor_data"
                className="mb-1 text-sm text-gray-600"
              >
                Doctor
              </label>
              <select
                name="doctor_data"
                id="doctor_data"
                className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="mb-1 text-sm text-gray-600"
              >
                Payment mode
              </label>
              <select
                id="payment_mode"
                name="payment_mode"
                className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.payment_mode}
                disabled={isReadOnly}
                onChange={handleChange}
              >
                <option value="">Payment Mode</option>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
          </div>

          {isDoctor && (
            <>
              {/* Chief Complaints */}
              <div className="mt-8">
                <label className="block font-semibold text-gray-700 mb-2">
                  Chief Complaints
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <InputField
                    type="text"
                    name="complaintInput"
                    value={form.complaintInput || ""}
                    onChange={handleComplaintInput}
                    placeholder="Type complaint..."
                    list="complaintSuggestions"
                  />
                  <datalist id="complaintSuggestions">
                    {allComplaints.map((c) => (
                      <option key={c.id} value={c.name} />
                    ))}
                  </datalist>

                  <select
                    name="complaintDuration"
                    value={form.complaintDuration || ""}
                    onChange={handleChange}
                    className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Duration</option>
                    <option value="1">1 day</option>
                    <option value="2">2 days</option>
                    <option value="3">3 days</option>
                    <option value="4">4 days</option>
                    <option value="5">5 days</option>
                    <option value="6">6 days</option>
                    <option value="7">1 week</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleAddComplaint}
                    className="bg-blue-600 hover:bg-blue-700 transition duration-200 text-white px-4 py-2 rounded-md flex items-center justify-center"
                  >
                    <AiOutlinePlus className="mr-1" /> Add
                  </button>
                </div>

                <ul className="divide-y border rounded-md overflow-hidden">
                  {selectedComplaints.map((c, index) => (
                    <li
                      key={index}
                      className="grid grid-cols-3 items-center p-3 bg-white hover:bg-gray-50 transition"
                    >
                      {/* Complaint name (left-aligned, truncated if long) */}
                      <span className="text-gray-700 truncate">{c.name}</span>

                      {/* Duration (center-aligned) */}
                      <span className="text-gray-700 text-center">
                        {c.duration} {c.duration === "1" ? "day" : "days"}
                      </span>

                      {/* Delete button (right-aligned) */}
                      <button
                        type="button"
                        onClick={() => handleRemoveComplaint(index)}
                        className="text-red-500 hover:text-red-600 justify-self-end cursor-pointer"
                      >
                        <AiOutlineDelete />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Vitals */}
              <div className="mt-8">
                <h4 className="font-semibold text-gray-700 mb-4">Vitals</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {["BP", "PR", "SPO", "Sugar"].map((vital) =>
                    vital === "Sugar" ? (
                      <div key={vital} className="flex items-center gap-2">
                        <InputField
                          name="Sugar"
                          value={vitals.Sugar?.split(" ")[0] || ""}
                          onChange={(e) => {
                            const type = vitals.Sugar?.split(" ")[1] || "";
                            setVitals((prev) => ({
                              ...prev,
                              Sugar: `${e.target.value} ${type}`.trim(),
                            }));
                          }}
                          placeholder="Sugar"
                          className="w-30"
                        />
                        <select
                          name="SugarType"
                          value={vitals.Sugar?.split(" ")[1] || ""}
                          onChange={(e) => {
                            const value = vitals.Sugar?.split(" ")[0] || "";
                            setVitals((prev) => ({
                              ...prev,
                              Sugar: `${value} ${e.target.value}`.trim(),
                            }));
                          }}
                          className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Type</option>
                          <option value="R">R</option>
                          <option value="P">P</option>
                          <option value="F">F</option>
                        </select>
                      </div>
                    ) : (
                      <InputField
                        key={vital}
                        name={vital}
                        value={vitals[vital] || ""}
                        onChange={handleVitalsChange}
                        placeholder={vital}
                      />
                    )
                  )}
                </div>
              </div>

              {/* Examination */}
              <div className="mt-8">
                <h4 className="font-semibold text-gray-700 mb-4">
                  Examination
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {["RS", "CVS", "PA", "CNS"].map((exam) => (
                    <InputField
                      key={exam}
                      name={exam}
                      value={examination[exam] || ""}
                      onChange={handleExaminationChange}
                      placeholder={exam}
                    />
                  ))}
                </div>
              </div>

              {/* Medicines */}
              <div className="mt-8">
                <label className="block font-semibold text-gray-700 mb-2">
                  Medicine
                </label>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <InputField
                    type="text"
                    name="medicineInput"
                    value={form.medicineInput || ""}
                    onChange={handleMedicineInput}
                    placeholder="Type medicine..."
                    list="medicineSuggestions"
                  />
                  <datalist id="medicineSuggestions">
                    {allMedicine.map((m) => (
                      <option key={m.id} value={m.medicine_name} />
                    ))}
                  </datalist>

                  <InputField
                    type="number"
                    name="medicineQty"
                    value={form.medicineQty || ""}
                    onChange={handleChange}
                    placeholder="Quantity"
                  />

                  <InputField
                    name="medicineDose"
                    value={form.medicineDose || ""}
                    onChange={handleChange}
                    placeholder="Doses (e.g., 0-1-0)"
                    pattern="^\d{1,2}-\d{1,2}-\d{1,2}$"
                  />

                  <button
                    type="button"
                    onClick={handleAddMedicine}
                    className="bg-blue-600 hover:bg-blue-700 transition duration-200 text-white px-4 py-2 rounded-md flex items-center justify-center mb-4"
                  >
                    <AiOutlinePlus className="mr-1" /> Add Medicine
                  </button>
                </div>

                <ul className="divide-y border rounded-md overflow-hidden">
                  {selectedMedicine.map((m, index) => (
                    <li
                      key={index}
                      className="grid grid-cols-[1fr_1fr_1fr_auto] items-center p-3 bg-white hover:bg-gray-50 transition"
                    >
                      {/* Medicine Name (left, truncate if too long) */}
                      <span className="text-gray-700 truncate">{m.name}</span>

                      {/* Quantity (centered) */}
                      <span className="text-gray-700 text-center">
                        {m.quantity} qty
                      </span>

                      {/* Doses (centered) */}
                      <span className="text-gray-700 text-center">
                        {m.doses &&
                          (() => {
                            const [morning, afternoon, evening] =
                              m.doses.split("-");
                            return `${morning} morning ${afternoon} afternoon ${evening} evening`;
                          })()}
                      </span>

                      {/* Delete Button (right aligned) */}
                      <button
                        onClick={() => handleRemoveMedicine(index)}
                        type="button"
                        className="text-red-500 hover:text-red-600 justify-self-end cursor-no-drop"
                      >
                        <AiOutlineDelete />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* deitry Advice and Next Visit */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 items-start">
                {/* Dietary Advice Section */}
                <div>
                  <h4 className="font-semibold text-gray-700 mb-4">
                    Dietary Advice
                  </h4>

                  {/* Input + Add Button */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <InputField
                      name="dietary_advice"
                      value={deitsuggestions}
                      onChange={handleDietInput}
                      placeholder="Dietary Advice"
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
                  <ul className="divide-y rounded-md overflow-hidden bg-white max-w-md">
                    {allDeitsuggestions.map((m, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center p-3 hover:bg-gray-50 transition"
                      >
                        <span className="text-gray-700 truncate pr-4">{m}</span>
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
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-medium text-gray-700">
                    Next Visit In
                  </label>

                  {/* Number Input */}
                  <InputField
                    type="number"
                    name="visitOffset"
                    value={visitOffset}
                    onChange={handleNumberChange}
                    placeholder="Enter number"
                    min={0}
                    className="w-full"
                  />

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => calculateNextVisit("days", visitOffset)}
                      className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600"
                    >
                      Days
                    </button>
                    <button
                      type="button"
                      onClick={() => calculateNextVisit("weeks", visitOffset)}
                      className="px-4 py-2 rounded-md bg-green-500 text-white hover:bg-green-600"
                    >
                      Weeks
                    </button>
                    <button
                      type="button"
                      onClick={() => calculateNextVisit("months", visitOffset)}
                      className="px-4 py-2 rounded-md bg-purple-500 text-white hover:bg-purple-600"
                    >
                      Months
                    </button>
                  </div>

                  {/* Read-Only Output */}
                  <InputField
                    type="text"
                    name="next_visit"
                    value={form.next_visit || ""}
                    readOnly
                    placeholder="Next Visit Date"
                    className="w-full"
                  />
                </div>
              </div>
            </>
          )}
          {/* Advice textarea */}
          {/* <div className="flex flex-col">
            <label
              htmlFor="advice"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Advice
            </label>
            <textarea
              id="advice"
              name="advice"
              value={form.advice || ""}
              onChange={handleChange}
              placeholder="Advice"
              className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div> */}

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
