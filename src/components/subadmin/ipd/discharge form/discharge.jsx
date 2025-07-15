// src/components/DischargeForm.jsx
import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx"; // Adjust path as needed
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js"; // update path as per your project
import useBedVM from "../../../../viewmodels/sub admin/useBedVM.js";
import { IoMdArrowRoundBack } from "react-icons/io";

const DischargeForm = ({ patient, setToggleDischargeForm }) => {
  const [form, setForm] = useState({
    patientId: patient?.id || "",
    dischargeNote: "",
    dischargeDateTime: "",
  });

  const { updateIpdData } = useIpdVM();
  const { updateBedStatus } = useBedVM();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "patientId" ? Math.max(0, Number(value)) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.patientId !== patient.id) {
      alert("Incorrect Patient ID!");
      return;
    }

    const ipdPayload = {
      datetime_discharge: form.dischargeDateTime,
      dd_note: form.dischargeNote,
    };

    const bedPayload = {
      status: "vacant",
    };

    try {
      await updateIpdData({ id: patient.id, data: ipdPayload });
      await updateBedStatus({ id: patient.bed_data.id, data: bedPayload });
      setToggleDischargeForm(false);
    } catch (error) {
      alert("Something went wrong.");
      console.error(error);
    }
  };

  return (
<div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/10 z-50">
  <form
    onSubmit={handleSubmit}
    className="bg-white px-6 py-8 rounded-xl shadow-lg max-w-md w-full border border-blue-100"
  >
    {/* Header - keep unchanged */}
    <div className="flex items-center justify-between mb-6">
      <button
        type="button"
        onClick={() => setToggleDischargeForm(false)}
        className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
      >
        <IoMdArrowRoundBack className="text-2xl" />
      </button>
      <h2 className="text-2xl font-semibold text-blue-700">Discharge Patient</h2>
      <div className="w-8" />
    </div>

    {/* Fields */}
    <div className="space-y-5">
      <InputField
        label="Patient ID"
        name="patientId"
        type="number"
        value={form.patientId}
        onChange={handleChange}
        required
        inputMode="numeric"
        className="rounded-md shadow-sm"
      />
      <InputField
        label="Discharge Date & Time"
        name="dischargeDateTime"
        type="datetime-local"
        value={form.dischargeDateTime}
        onChange={handleChange}
        required
        className="rounded-md shadow-sm"
      />
      <InputField
        label="Discharge Note"
        name="dischargeNote"
        type="text"
        value={form.dischargeNote}
        onChange={handleChange}
        required
        placeholder="Enter discharge notes..."
        className="rounded-md shadow-sm"
      />
    </div>

    {/* Buttons */}
    <div className="flex justify-between mt-8">
      <button
        type="button"
        className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
        onClick={() => setToggleDischargeForm(false)}
      >
        Cancel
      </button>
      <button
        type="submit"
        className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
      >
        Discharge
      </button>
    </div>
  </form>
</div>


  );
};

export default DischargeForm;
