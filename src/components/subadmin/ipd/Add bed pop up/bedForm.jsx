import React from "react";
import useBedVM from "../../../../viewmodels/sub admin/useBedVM";

const AddBedModal = ({ onClose }) => {
  const { bedFormData, handleChange, addBed } = useBedVM();

  const handleSubmit = () => {
    if (bedFormData.name === "" || bedFormData.bed_number === "") {
      alert("fill every field");
      return;
    }
    addBed(bedFormData);
    onClose();
  };

  const bedTypes = [
    "ICU",
    "General",
    "Pediatric",
    "NICU",
    "Maternity",
    "Obstetric",
    "Surgical",
    "Post-Operative",
    "Emergency",
    "Isolation",
    "Psychiatric",
    "Burn Unit",
    "Dialysis",
    "Rehabilitation",
    "Geriatric",
    "Palliative Care",
    "Long-Term Care",
    "Home Care",
    "Electric",
    "Manual",
    "Low Bed",
    "Air Mattress",
    "Bariatric",
    "Transport / Stretcher",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-md p-6 w-full max-w-sm shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Add New Bed</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Bed No
          </label>
          <input
            type="number"
            name="bed_number"
            placeholder="Bed No"
            value={bedFormData.bed_number}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Bed Type
          </label>
          <select
            name="name"
            value={bedFormData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none"
          >
            <option value="">Select Bed Type</option>
            {bedTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-4">
          <button className="text-red-500 font-medium" onClick={onClose}>
            Close
          </button>
          <button className="text-green-600 font-medium" onClick={handleSubmit}>
            Yes, Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBedModal;
