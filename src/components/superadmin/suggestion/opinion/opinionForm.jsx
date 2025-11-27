// components/subadmin/opinion/OpinionForm.jsx

import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { createOpinion, updateOpinion } from "../../../../models/sub admin/opinionSlice";
import { IoMdArrowRoundBack } from "react-icons/io";

const OpinionForm = ({ opinion, mode = "create", onBack }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({ opinion_name: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (mode === "edit" && opinion) {
      setFormData({ opinion_name: opinion.opinion_name || "" });
    } else {
      setFormData({ opinion_name: "" });
    }
  }, [opinion, mode]);

  const handleChange = (e) => {
    setFormData({ opinion_name: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.opinion_name.trim()) {
      alert("Opinion name is required!");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = { opinion_name: formData.opinion_name.trim() };

      if (mode === "create") {
        await dispatch(createOpinion(payload)).unwrap();
        alert("Opinion added successfully!");
      } else if (mode === "edit") {
        await dispatch(updateOpinion({ id: opinion.id, data: payload })).unwrap();
        alert("Opinion updated successfully!");
      }

      onBack(); // Return to list
    } catch (error) {
      console.error("Error saving opinion:", error);
      alert("Failed to save. Please try again.");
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
              {mode === "create" ? "Add Opinion" : "Edit Opinion"}
            </h2>
            <div className="w-10" />
          </div>
        </div>

        {/* Body */}
        <div className="p-8">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Opinion Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.opinion_name}
              onChange={handleChange}
              required
              placeholder="e.g., WEAKNESS"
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
              <>{mode === "create" ? "Add Opinion" : "Update Opinion"}</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default OpinionForm;