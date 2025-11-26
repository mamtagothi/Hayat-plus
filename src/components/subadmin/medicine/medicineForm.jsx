// function MedicineForm ({medicine, mode, onBack}) {
//     console.log(medicine, "data");

//     return (
//         <h1 onClick={onBack}>
//             this is the medicine form
//         </h1>
//     );
// }

// export default MedicineForm;

import { FiArrowLeft } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import {
  createMedicine,
  updateMedicine,
} from "../../../models/sub admin/medicineSlice.js";
import Loader from "../../Loader.jsx";

const MedicineForm = ({ medicine, mode = "create", onBack }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    medicine_name: "",
    composition: "",
    dosage: "",
    meal_time: "",
    quantity: "",
    brand_name: "", // optional
    medicine_type: "", // optional - you can add dropdown later
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form when editing/viewing
  useEffect(() => {
    if (medicine && (mode === "edit" || mode === "view")) {
      setFormData({
        medicine_name: medicine.medicine_name || "",
        composition: medicine.composition || "",
        dosage: medicine.dosage || "",
        meal_time: medicine.meal_time || "",
        quantity: medicine.quantity || "",
        brand_name: medicine.brand_name || "",
        medicine_type: medicine.medicine_type || "",
      });
    }
  }, [medicine, mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === "view") return;

    setIsSubmitting(true);

    const payload = {
      medicine_name: formData.medicine_name.trim(),
      composition: formData.composition.trim() || null,
      dosage: formData.dosage.trim() || null,
      meal_time: formData.meal_time.trim() || null,
      quantity: formData.quantity.trim() || null,
      brand_name: formData.brand_name.trim() || null,
      medicine_type: formData.medicine_type.trim() || null,
    };

    try {
      if (mode === "create") {
        await dispatch(createMedicine(payload)).unwrap();
        alert("Medicine added successfully!");
      } else if (mode === "edit") {
        await dispatch(
          updateMedicine({ id: medicine.id, data: payload })
        ).unwrap();
        alert("Medicine updated successfully!");
      }
      onBack();
    } catch (err) {
      alert("Error: " + (err.message || "Something went wrong"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const isViewMode = mode === "view";
  const isEditMode = mode === "edit";
  const isCreateMode = mode === "create";

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onBack}
            className="text-gray-600 hover:text-gray-900 transition"
          >
            <FiArrowLeft size={28} />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            {isViewMode
              ? "Medicine Details"
              : isEditMode
              ? "Edit Medicine"
              : "Add Medicine"}
          </h1>
        </div>

        {/* Form Card - Matches Flutter UI Exactly */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Medicine Name */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Medicine Name
              </label>
              <input
                type="text"
                name="medicine_name"
                value={formData.medicine_name}
                onChange={handleChange}
                disabled={isViewMode}
                required
                placeholder="e.g., Azithromycin"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            </div>

            {/* Composition */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Composition
              </label>
              <input
                type="text"
                name="composition"
                value={formData.composition}
                onChange={handleChange}
                disabled={isViewMode}
                placeholder="e.g., Paracetamol 500mg"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            </div>

            {/* Dosage */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Dosage
              </label>
              <input
                type="text"
                name="dosage"
                value={formData.dosage}
                onChange={handleChange}
                disabled={isViewMode}
                placeholder="e.g., 1-0-1 or 500mg"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            </div>

            {/* Meal Time */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Meal Time
              </label>
              <input
                type="text"
                name="meal_time"
                value={formData.meal_time}
                onChange={handleChange}
                disabled={isViewMode}
                placeholder="e.g., After Meal"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            </div>

            {/* Medicine Type */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Medicine Type
              </label>
              <input
                type="text"
                name="medicine_type"
                value={formData.medicine_type}
                onChange={handleChange}
                disabled={isViewMode}
                placeholder="Medicine Type"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            </div>

            {/* brand name */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Brand Name
              </label>
              <input
                type="text"
                name="brand_name"
                value={formData.brand_name}
                onChange={handleChange}
                disabled={isViewMode}
                placeholder="Brand Name"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="text"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                disabled={isViewMode}
                placeholder="e.g., 10 tablets"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              />
            </div>

            {/* Submit Button */}
            {!isViewMode && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg py-5 rounded-xl transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSubmitting ? (
                  <Loader size="sm" />
                ) : isCreateMode ? (
                  "Add Medicine"
                ) : (
                  "Update Medicine"
                )}
              </button>
            )}

            {/* View Mode: Back Only */}
            {isViewMode && (
              <button
                type="button"
                onClick={onBack}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold text-lg py-5 rounded-xl transition"
              >
                Back to List
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default MedicineForm;
