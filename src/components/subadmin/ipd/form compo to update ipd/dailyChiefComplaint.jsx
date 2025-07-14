import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM.js";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import useComplaintVM from "../../../../viewmodels/sub admin/useComplaintVM.js";
import { FiChevronUp, FiChevronDown, FiTrash2} from "react-icons/fi";

const ChiefComplaintsInput = () => {
  const {
    patchReqFormData,
    existingChiefComplaint,
    addChiefComplaintEntry,
    removeToArray,
  } = useIpdVM();

  const { allComplaints } = useComplaintVM();

  const [showExistingChief, setShowExistingChief] = useState(false);

  const getStartOfDayISO = () => {
    const now = new Date();

    // Get IST offset in milliseconds (UTC+5:30 = 330 minutes)
    const istOffset = 330 * 60 * 1000;

    // Convert current UTC time to IST
    const istTime = new Date(now.getTime() + istOffset);

    // Set IST time to start of the day
    istTime.setHours(0, 0, 0, 0);

    // Convert back to UTC for ISO string
    const utcEquivalent = new Date(istTime.getTime() - istOffset);

    return utcEquivalent.toISOString(); // Still in ISO format but represents IST 00:00
  };

  const [selectedStaff, setSelectedStaff] = useState("");
  const [condition, setCondition] = useState("");
  const [duration, setDuration] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState("");
  const { allStaff } = useStaffVM();

  const handleAddComplaint = () => {
    const matched = allComplaints.find((c) => c.name === selectedComplaint);
    if (!duration || !matched || !selectedStaff || !condition) return;

    const newEntry = {
      duration,
      complaints_data: matched.id,
    };

    // Dispatch immediately
    addChiefComplaintEntry(
      getStartOfDayISO(),
      selectedStaff,
      [newEntry],
      condition
    );

    // Reset input fields
    setDuration("");
    setSelectedComplaint("");
    setCondition("");
  };

  return (
    // <>
    //   <div className="p-2 bg-white shadow rounded flex flex-wrap gap-2 items-center">
    //     {/* Staff Select */}
    //     <div className="w-48">
    //       <select
    //         value={selectedStaff}
    //         onChange={(e) => setSelectedStaff(e.target.value)}
    //         className="input border px-4 py-2 rounded w-full"
    //       >
    //         <option value="">Select Staff</option>
    //         {allStaff?.map((staff) => (
    //           <option key={staff.id} value={staff.id}>
    //             {staff.staff_name}
    //           </option>
    //         ))}
    //       </select>
    //     </div>

    //     {/* Complaint Input */}
    //     <div className="w-48">
    //       <InputField
    //         value={selectedComplaint}
    //         onChange={(e) => setSelectedComplaint(e.target.value)}
    //         placeholder="Complaint"
    //         list="complaint-options"
    //       />
    //       <datalist id="complaint-options">
    //         {allComplaints?.map((item) => (
    //           <option key={item.id} value={item.name} />
    //         ))}
    //       </datalist>
    //     </div>

    //     <div className="w-48">
    //       <InputField
    //         value={condition}
    //         onChange={(e) => setCondition(e.target.value)}
    //         placeholder="current condition"
    //       />
    //     </div>

    //     {/* Duration */}
    //     <div className="w-40">
    //       <select
    //         value={duration}
    //         onChange={(e) => setDuration(e.target.value)}
    //         className="input border px-4 py-2 rounded w-full"
    //       >
    //         <option value="">Duration</option>
    //         <option value="1 day">1 Day</option>
    //         <option value="2 days">2 Days</option>
    //         <option value="3 days">3 Days</option>
    //         <option value="4 days">4 Days</option>
    //       </select>
    //     </div>

    //     {/* Add Complaint to List */}
    //     <button
    //       type="button"
    //       onClick={handleAddComplaint}
    //       className="bg-blue-600 text-white px-4 py-2 rounded"
    //     >
    //       +
    //     </button>
    //   </div>

    //   {/* Existing + New Lists (as before) */}
    //   <div className="mt-4">
    //     <h4 className="font-semibold">Existing:</h4>

    //     {existingChiefComplaint?.length === 0 ? (
    //       <p className="text-sm text-gray-500">No complaints available.</p>
    //     ) : (
    //       existingChiefComplaint.map((item, i) => (
    //         <div
    //           key={i}
    //           className="bg-green-100 border border-green-300 rounded-md p-3 mb-2"
    //         >
    //           <div className="flex justify-between items-center mb-2">
    //             <div>
    //               <p className="text-sm text-gray-700">
    //                 <strong>Date:</strong> {item.datetime}
    //               </p>
    //               <p className="text-sm text-gray-700">
    //                 <strong>Staff:</strong>{" "}
    //                 {item.staff_data?.staff_name ||
    //                   `ID: ${item.staff_data?.id}`}
    //               </p>
    //             </div>
    //             <FiTrash2
    //               onClick={() => removeToArray(i, "daily_chief_complaints")}
    //               className="text-red-500 cursor-no-drop"
    //               title="Remove this entry"
    //             />
    //           </div>

    //           <ul className="ml-2 text-sm text-gray-800 space-y-1">
    //             {item.chief_complaints?.map((c, j) => (
    //               <li key={j} className="pl-2 border-l-2 border-green-600">
    //                 <strong>Complaint:</strong>{" "}
    //                 {c.complaints_data?.name || `ID: ${c.complaints_data?.id}`}{" "}
    //                 <br />
    //                 <strong>Duration:</strong> {c.duration} <br />
    //                 <strong>Status:</strong> {c.status}
    //               </li>
    //             ))}
    //           </ul>
    //         </div>
    //       ))
    //     )}
    //   </div>

    //   {patchReqFormData.daily_chief_complaints?.length > 0 && (
    //     <div className="mt-2">
    //       <h4 className="font-semibold">To Be Submitted:</h4>
    //       {patchReqFormData.daily_chief_complaints.map((item, i) => (
    //         <div
    //           key={i}
    //           className="flex justify-between items-center bg-green-100 p-2 my-1 rounded"
    //         >
    //           <span>
    //             {item.chief_complaints.map((c, j) => {
    //               const matched = allComplaints.find(
    //                 (cc) => cc.id === c.complaints_data
    //               );
    //               return (
    //                 <span key={j}>
    //                   {matched?.name || `ID: ${c.complaints_data}`} -{" "}
    //                   {c.duration}
    //                   {j < item.chief_complaints.length - 1 && ", "}
    //                 </span>
    //               );
    //             })}
    //           </span>
    //           <FiTrash2
    //             className="text-red-500 cursor-pointer"
    //             onClick={() => removeToArray(i, "daily_chief_complaints")}
    //           />
    //         </div>
    //       ))}
    //     </div>
    //   )}
    // </>

<>
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-6">
    <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">Chief Complaint</h3>

    {/* Input Section */}
    <div className="flex flex-wrap md:flex-nowrap gap-4 items-end mb-8">
      {/* Staff */}
      <div className="w-full md:w-48">
        <label className="text-sm font-medium text-gray-700 mb-1 block">Staff</label>
        <select
          value={selectedStaff}
          onChange={(e) => setSelectedStaff(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="">Select Staff</option>
          {allStaff?.map((staff) => (
            <option key={staff.id} value={staff.id}>
              {staff.staff_name}
            </option>
          ))}
        </select>
      </div>

      {/* Complaint */}
      <div className="w-full md:w-48">
        <label className="text-sm font-medium text-gray-700 mb-1 block">Complaint</label>
        <InputField
          value={selectedComplaint}
          onChange={(e) => setSelectedComplaint(e.target.value)}
          placeholder="Complaint"
          list="complaint-options"
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <datalist id="complaint-options">
          {allComplaints?.map((item) => (
            <option key={item.id} value={item.name} />
          ))}
        </datalist>
      </div>

      {/* Condition */}
      <div className="w-full md:w-48">
        <label className="text-sm font-medium text-gray-700 mb-1 block">Condition</label>
        <InputField
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="Current condition"
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Duration */}
      <div className="w-full md:w-40">
        <label className="text-sm font-medium text-gray-700 mb-1 block">Duration</label>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="">Select</option>
          <option value="1 day">1 Day</option>
          <option value="2 days">2 Days</option>
          <option value="3 days">3 Days</option>
          <option value="4 days">4 Days</option>
        </select>
      </div>

      {/* Add Button */}
      <div>
        <button
          type="button"
          onClick={handleAddComplaint}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition"
        >
          Add
        </button>
      </div>
    </div>

    {/* To Be Submitted */}
    {patchReqFormData.daily_chief_complaints?.length > 0 && (
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-green-700 mb-3">To Be Submitted</h4>
        {patchReqFormData.daily_chief_complaints.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-green-50 hover:bg-green-100 transition p-3 my-1 rounded-xl border border-green-200"
          >
            <span className="text-sm text-green-900">
              {item.chief_complaints.map((c, j) => {
                const matched = allComplaints.find(cc => cc.id === c.complaints_data);
                return (
                  <span key={j}>
                    {matched?.name || `ID: ${c.complaints_data}`} – {c.duration}
                    {j < item.chief_complaints.length - 1 && ", "}
                  </span>
                );
              })}
            </span>
            <FiTrash2
              className="text-red-500 cursor-pointer hover:text-red-600 transition"
              onClick={() => removeToArray(i, "daily_chief_complaints")}
              title="Remove this entry"
            />
          </div>
        ))}
      </div>
    )}

    {/* Previously Submitted with Dropdown */}
    <div>
      <button
        onClick={() => setShowExistingChief(!showExistingChief)}
        type="button"
        className="flex items-center justify-between w-full font-semibold text-gray-800 text-lg mb-3 focus:outline-none"
      >
        <span>Previously Submitted</span>
        {showExistingChief ? (
          <FiChevronUp className="text-xl transition-transform" />
        ) : (
          <FiChevronDown className="text-xl transition-transform" />
        )}
      </button>

      {showExistingChief && (
        <>
          {existingChiefComplaint?.length === 0 ? (
            <p className="text-sm text-gray-500 ml-1">No complaints available.</p>
          ) : (
            existingChiefComplaint.map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 hover:shadow transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm text-gray-700 mb-1">
                      <strong>Date:</strong> {item.datetime}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Staff:</strong>{" "}
                      {item.staff_data?.staff_name || `ID: ${item.staff_data?.id}`}
                    </p>
                  </div>
                  <FiTrash2
                    onClick={() => removeToArray(i, "daily_chief_complaints")}
                    className="text-gray-400 cursor-not-allowed"
                    title="Cannot delete existing entry"
                  />
                </div>

                <ul className="ml-2 text-sm text-gray-800 space-y-2">
                  {item.chief_complaints?.map((c, j) => (
                    <li key={j} className="pl-2 border-l-2 border-blue-500">
                      <strong>Complaint:</strong>{" "}
                      {c.complaints_data?.name || `ID: ${c.complaints_data?.id}`} <br />
                      <strong>Duration:</strong> {c.duration} <br />
                      <strong>Status:</strong> {c.status}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </>
      )}
    </div>
  </div>
</>

  );
};

export default ChiefComplaintsInput;
