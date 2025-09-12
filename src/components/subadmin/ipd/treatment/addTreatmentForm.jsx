import React, { useState } from "react";
import InputField from "../../input";
import useMedicineVM from "../../../../viewmodels/sub admin/useMedicineVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import { IoMdArrowRoundBack } from "react-icons/io";

const AddTreatmentForm = ({ onBack, editableMedicineData, isEditing }) => {
  const [form, setForm] = useState({
    medicine_data: isEditing ? editableMedicineData.medicine_data : "",
    dosage: isEditing ? editableMedicineData.dosage  : "",
    date_time: isEditing ? editableMedicineData.date_time : "",
  });
  const { allMedicine } = useMedicineVM();
  const { currentPatient, changeStatus } = useIpdVM();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.medicine_data || !form.dosage || !form.date_time) {
      alert("Please fill all fields");
      return;
    }
    const selectedMed = allMedicine.find(
      (m) => m.medicine_name === form.medicine_data
    );

    const formatDate = (isoDate) => {
      if (!isoDate) return "";
      const [year, month, day] = isoDate.split("-");
      return `${day}-${month}-${year}`; // DD-MM-YYYY
    };
    if(isEditing) {
          const payload = {
          date_time: formatDate(form.date_time),
          medicine_data: selectedMed.id,
          dosage: form.dosage,
    };
      const res = await fetch(`https://hayatplus.pythonanywhere.com/ipd_update/${currentPatient?.id}/treatment_chart/${editableMedicineData.index}/`,  {
        method: 'PATCH',
        headers: {"content-type": "application/json"},
        body: JSON.stringify(payload)
      })

      if(res.ok) {
        changeStatus();
      } else  {
        alert("somthing went wrong");
        console.error("something went wrong in editing treatment");
      }
    } else {
    const payload = {
      treatment_chart: [
        {
          date_time: formatDate(form.date_time),
          medicine_data: selectedMed.id,
          dosage: form.dosage,
          quantity: 0,
        },
      ],
    };

    const res = await fetch(
      `https://hayatplus.pythonanywhere.com/ipd/${currentPatient?.id}/`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
        headers: {
          "content-type": "application/json",
        },
      }
    );

    if (res.ok) {
      changeStatus();
      onBack();
    } else {
      alert("something went wrong at adding treatment");
    }
    }

  };

  // dosage options
  const dosageOptions = [
    "0-0-1",
    "0-1-0",
    "0-1-1",
    "1-0-0",
    "1-0-1",
    "1-1-0",
    "1-1-1",
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/10 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white px-6 py-8 rounded-xl shadow-lg max-w-md w-full border border-blue-100"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onBack}
            className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
          >
            <IoMdArrowRoundBack className="text-2xl" />
          </button>
          <h2 className="text-2xl font-semibold text-blue-700">
            Enter Treatment Details
          </h2>
          <div className="w-8" />
        </div>

        {/* Fields */}
        <div className="space-y-5">
          {/* Medicine Name with datalist */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-600">
              Medicine Name
            </label>
            <input
              type="text"
              name="medicine_data"
              list="medicine-list"
              value={form.medicine_data}
              onChange={handleChange}
              placeholder="Select Medicine"
              className="border border-gray-300 rounded-md shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-blue-500"
            />
            <datalist id="medicine-list">
              {allMedicine.map((med) => (
                <option key={med.id} value={med.medicine_name}>
                  {med.medicine_name}
                </option>
              ))}
            </datalist>
          </div>

          {/* Dosage with datalist */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-600">
              Dosage (Morning-Afternoon-Night)
            </label>
            <input
              type="text"
              name="dosage"
              list="dosage-list"
              value={form.dosage}
              onChange={handleChange}
              placeholder="Enter dosage..."
              className="border border-gray-300 rounded-md shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-blue-500"
            />
            <datalist id="dosage-list">
              {dosageOptions.map((opt, idx) => (
                <option key={idx} value={opt} />
              ))}
            </datalist>
          </div>

          {/* Date */}
          <InputField
            label="Date"
            type="date"
            name="date_time"
            value={form.date_time}
            onChange={handleChange}
            required
            className="rounded-md shadow-sm"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-8">
          <button
            type="button"
            className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
            onClick={onBack}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
          >
            + Add Chart
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTreatmentForm;
