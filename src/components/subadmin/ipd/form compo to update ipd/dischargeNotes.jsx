import React from "react";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../../../../components/subadmin/input.jsx";
import { updatePatchFormField } from "../../../../models/sub admin/ipd slice/ipdSlice.js"; // assuming it's exported

function DischargeNote() {
  const dispatch = useDispatch();
  const { patchReqFormData } = useSelector((state) => state.ipd);

  const handleChange = (e) => {
    dispatch(updatePatchFormField({ name: "dd_note", value: e.target.value }));
  };

  return (
<div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-6 space-y-4">
  <h3 className="text-2xl font-bold text-blue-700 border-b pb-2">Discharge Note</h3>

  <div className="space-y-1">
    <label className="text-sm font-medium text-gray-700 block mb-1">Discharge Note</label>
    <InputField
      name="dd_note"
      placeholder="Enter discharge note..."
      value={patchReqFormData.dd_note}
      onChange={handleChange}
      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
    />
  </div>
</div>

  );
}

export default DischargeNote;
