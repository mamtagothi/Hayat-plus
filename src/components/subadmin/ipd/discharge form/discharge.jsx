import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx"; // adjust path
import { IoMdArrowRoundBack } from "react-icons/io";

const DischargeForm = ({
  title = "Discharge Patient",
  fields = [],
  onSubmit, // (form) => {}
  onClose,  // () => {}
}) => {
  const initialState = fields.reduce((acc, field) => {
    acc[field.name] = field.defaultValue || "";
    return acc;
  }, {});

  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(form); // handle validation inside `onSubmit`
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
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
          >
            <IoMdArrowRoundBack className="text-2xl" />
          </button>
          <h2 className="text-2xl font-semibold text-blue-700">{title}</h2>
          <div className="w-8" />
        </div>

        {/* Fields */}
        <div className="space-y-5">
          {fields.map((field) => (
            <InputField
              key={field.name}
              label={field.label}
              name={field.name}
              type={field.type}
              value={form[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              required={field.required}
              inputMode={field.inputMode}
              className="rounded-md shadow-sm"
            />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-8">
          <button
            type="button"
            className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default DischargeForm;
