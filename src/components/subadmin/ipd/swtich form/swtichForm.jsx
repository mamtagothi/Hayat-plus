import React, { useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import useBedVM from "../../../../viewmodels/sub admin/useBedVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function SwitchForm({ onBack, patient, setToggleSwitchBed }) {
  const [selectedBedId, setSelectedBedId] = useState("");
  const { updateBedStatus, vacantBeds } = useBedVM();
  const { updateIpdData } = useIpdVM();

  console.log(patient);

  const handleSwitch = async () => {
    if (!selectedBedId) return alert("Please select a bed");

    try {
      // 1. Mark current bed as vacant
      await updateBedStatus({
        id: Number(patient.bed_data?.id),
        data: { status: "vacant" },
      });

      // 2. Mark new bed as occupied
      await updateBedStatus({
        id: Number(selectedBedId),
        data: { status: "occupied" },
      });

      // 3. Your additional request

      await updateIpdData({
        id: patient.id,
        data: { bed_data: Number(selectedBedId) },
      });

      setToggleSwitchBed(false);
    } catch (error) {
      console.error("Switch failed:", error);
    }
  };

  return (
<div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-white/10 z-50">
  <div className="bg-white px-6 py-8 rounded-xl shadow-lg max-w-md w-full border border-blue-100">
    {/* Header */}
    <div className="flex items-center justify-between mb-6">
      <button
        type="button"
        onClick={() => setToggleSwitchBed(false)}
        className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
      >
        <IoMdArrowRoundBack className="text-2xl" />
      </button>
      <h2 className="text-2xl font-semibold text-blue-700">Switch Bed</h2>
      <div className="w-8" /> {/* Spacer */}
    </div>

    {/* Fields */}
    <div className="space-y-5">
      {/* Patient Name */}
      <div>
        <label className="text-sm font-medium text-gray-600 mb-1 block">
          Patient Name
        </label>
        <div className="bg-blue-100 p-3 rounded-md text-black font-medium flex justify-between items-center shadow-sm">
          {patient?.patient_name || "-"}
          <span className="text-green-600 text-lg">✔️</span>
        </div>
      </div>

      {/* Current Bed */}
      <div>
        <label className="text-sm font-medium text-gray-600 mb-1 block">
          Current Bed
        </label>
        <div className="bg-blue-100 p-3 rounded-md text-black font-medium flex justify-between items-center shadow-sm">
          {patient?.bed_data?.name && patient?.bed_data?.bed_number
            ? `${patient.bed_data.name} ${patient.bed_data.bed_number}`
            : "-"}
          <span className="text-green-600 text-lg">✔️</span>
        </div>
      </div>

      {/* Available Beds */}
      <div>
        <label className="text-sm font-medium text-gray-600 mb-1 block">
          Available Beds
        </label>
        <select
          className="w-full border border-blue-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          value={selectedBedId}
          onChange={(e) => setSelectedBedId(e.target.value)}
        >
          <option value="">Select a bed</option>
          {vacantBeds.map((bed) => (
            <option key={bed.id} value={bed.id}>
              {bed.name} {bed.bed_number}
            </option>
          ))}
        </select>
      </div>
    </div>

    {/* Buttons */}
    <div className="flex justify-between mt-8">
      <button
        type="button"
        className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
        onClick={() => setToggleSwitchBed(false)}
      >
        Cancel
      </button>
      <button
        type="button"
        className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
        onClick={handleSwitch}
      >
        Switch Bed
      </button>
    </div>
  </div>
</div>
  );
}

export default SwitchForm;
