import { useEffect } from "react";
import useBedVM from "../../../../viewmodels/sub admin/useBedVM";
import { IoMdArrowRoundBack } from "react-icons/io";

const AddBedModal = ({ onClose, editableData }) => {
  const { bedFormData, handleChange, addBed, updataBeddata } = useBedVM();

  useEffect(() => {
    if (editableData) {
      // populate redux form state with existing values
      handleChange({ target: { name: "name", value: editableData.name } });
      handleChange({
        target: { name: "bed_number", value: editableData.bed_number },
      });
      handleChange({ target: { name: "status", value: editableData.status } });
    }
  }, [editableData]);

  const handleSubmit = () => {
    // putting obj as data instead of taking data from the state of redux for patch req of bed
    if (editableData) {
      updataBeddata(
        {
          name: bedFormData.name.trim() || editableData.name,
          bed_number: bedFormData.bed_number || editableData.bed_number,
          status: bedFormData.status.trim() || editableData.status,
        },
        editableData.id
      );
    } else {
      if (bedFormData.name === "" || bedFormData.bed_number === "") {
        alert("fill every field");
        return;
      }
      addBed(bedFormData);
    }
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
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/10 z-50">
      <div className="bg-white px-6 py-8 rounded-xl shadow-lg max-w-md w-full border border-blue-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
          >
            <IoMdArrowRoundBack className="text-2xl" />
          </button>
          <h2 className="text-2xl font-semibold text-blue-700">Add New Bed</h2>
          <div className="w-8" /> {/* Spacer */}
        </div>

        {/* Fields */}
        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Bed No
            </label>
            <input
              type="number"
              name="bed_number"
              placeholder="Enter Bed No"
              value={bedFormData.bed_number}
              onChange={handleChange}
              className="w-full border border-blue-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Bed Type
            </label>
            <select
              name="name"
              value={bedFormData.name}
              onChange={handleChange}
              className="w-full border border-blue-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            >
              <option value="">Select Bed Type</option>
              {bedTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Bed Status
            </label>
            <select
              name="status"
              value={bedFormData.status}
              onChange={handleChange}
              className="w-full border border-blue-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            >
              <option value="">Select Bed Type</option>
              <option value="vacant">Vacant</option>
              <option value="occupied">Occupied</option>
            </select>
          </div>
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
            type="button"
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
            onClick={handleSubmit}
          >
            {editableData ? "Update Bed" : "Yes, Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBedModal;
