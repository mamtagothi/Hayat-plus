// src/components/DischargeForm.jsx
import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx"; // Adjust path as needed
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js"; // update path as per your project
import useBedVM from "../../../../viewmodels/sub admin/useBedVM.js";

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
      await updateIpdData({id: patient.id, data: ipdPayload});
      await updateBedStatus({id: patient.bed_data.id,data: bedPayload});
      setToggleDischargeForm(false)
    } catch (error) {
      alert("Something went wrong.");
      console.error(error)
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl space-y-4 border border-blue-200"
      >
        <h2 className="text-xl font-semibold text-center mb-4">Discharge Form</h2>
        <InputField
          label="Patient ID"
          name="patientId"
          type="number"
          value={form.patientId}
          onChange={handleChange}
          required
          inputMode="numeric"
        />
        <InputField
          label="Discharge Date & Time"
          name="dischargeDateTime"
          type="datetime-local"
          value={form.dischargeDateTime}
          onChange={handleChange}
          required
        />
        <InputField
          label="Discharge Note"
          name="dischargeNote"
          type="text"
          value={form.dischargeNote}
          onChange={handleChange}
          required
          placeholder="Enter discharge notes..."
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setToggleDischargeForm(false)}
            className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default DischargeForm;
