// components/subadmin/diagnosis/DiagnosisForm.jsx

import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  createDiagnosis,
  updateDiagnosis,
} from "../../../../models/sub admin/diagnosisSlice";
import { IoMdArrowRoundBack } from "react-icons/io";

const DiagnosisForm = ({ diagnosis, mode = "create", onBack }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({ diagnosis_name: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (mode === "edit" && diagnosis) {
      setFormData({ diagnosis_name: diagnosis.diagnosis_name || "" });
    } else {
      setFormData({ diagnosis_name: "" });
    }
  }, [diagnosis, mode]);

  const handleChange = (e) => {
    setFormData({ diagnosis_name: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.diagnosis_name.trim()) {
      alert("Diagnosis name is required!");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = { diagnosis_name: formData.diagnosis_name.trim() };

      if (mode === "create") {
        await dispatch(createDiagnosis(payload)).unwrap();
        alert("Diagnosis added successfully!");
      } else if (mode === "edit") {
        await dispatch(
          updateDiagnosis({ id: diagnosis.id, data: payload })
        ).unwrap();
        alert("Diagnosis updated successfully!");
      }

      onBack(); // Close form and go back to list
    } catch (error) {
      console.error("Error saving diagnosis:", error);
      alert("Failed to save diagnosis. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-blue-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              disabled={isSubmitting}
              className="p-2 rounded-full hover:bg-white/20 transition"
            >
              <IoMdArrowRoundBack size={28} />
            </button>
            <h2 className="text-2xl font-bold">
              {mode === "create" ? "Add Diagnosis" : "Edit Diagnosis"}
            </h2>
            <div className="w-10" />
          </div>
        </div>

        {/* Body */}
        <div className="p-8">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Diagnosis Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.diagnosis_name}
              onChange={handleChange}
              required
              placeholder="e.g., Viral Fever"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm text-gray-800 placeholder-gray-400"
              autoFocus
            />
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-8 py-5 flex justify-between border-t border-gray-200">
          <button
            type="button"
            onClick={onBack}
            disabled={isSubmitting}
            className="px-6 py-3 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition shadow-md disabled:opacity-60 flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Saving...
              </>
            ) : (
              <>{mode === "create" ? "Add Diagnosis" : "Update Diagnosis"}</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DiagnosisForm;
