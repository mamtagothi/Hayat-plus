import React, { useState } from "react";
import InputField from "../../../subadmin/input.jsx"; // adjust path as needed
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import { FiChevronDown, FiChevronUp, FiTrash2 } from "react-icons/fi";
import useHistoryVM from "../../../../viewmodels/sub admin/useHIstoryVM.js";

const PastHistoryInput = () => {
  const [duration, setDuration] = useState("");
  const [pastHistoryData, setPastHistoryData] = useState("");
  const { addToArray, patchReqFormData, removeToArray, existingPastHistorys } = useIpdVM();
  const { allHistory } = useHistoryVM();
  const [showExisting, setShowExisting] = useState(false);

  const handleAdd = () => {
    if (!duration || !pastHistoryData) return;

    // Find matching item by name
    const selected = allHistory.find(
      (item) => item.name.toLowerCase() === pastHistoryData.toLowerCase()
    );

    if (!selected) {
      console.warn("Invalid past history name entered");
      return;
    }

    addToArray({
      duration,
      past_history_data: Number(selected.id), // ✅ use id, not the name
    },
    'past_historys'
  );

    setDuration("");
    setPastHistoryData("");
  };

  return (
    // <>
    //   <div className="p-2 bg-white shadow rounded flex items-center gap-2">
    //     {/* InputField with datalist for past_history_data */}
    //     <div className="relative w-60 ">
    //       <InputField
    //         name="past_history_data"
    //         placeholder="eg. Cervical"
    //         value={pastHistoryData}
    //         onChange={(e) => setPastHistoryData(e.target.value)}
    //         list="past-history-options"
    //       />
    //       <datalist id="past-history-options">
    //         {allHistory?.map((item, idx) => (
    //           <option key={item.id || idx} value={item.name}>
    //             {item.name}
    //           </option>
    //         ))}
    //       </datalist>
    //     </div>

    //     {/* Select dropdown for duration */}
    //     <div className="w-50">
    //       <select
    //         name="duration"
    //         value={duration}
    //         onChange={(e) => setDuration(e.target.value)}
    //         className="input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-blue-500 w-full"
    //       >
    //         <option value="" disabled>
    //           eg. 3 Mon...
    //         </option>
    //         <option value="1 day">1 Day</option>
    //         <option value="2 days">2 Days</option>
    //         <option value="3 days">3 Days</option>
    //         <option value="4 days">4 Days</option>
    //         <option value="5 days">5 Days</option>
    //         <option value="6 days">6 Days</option>
    //         <option value="1 week">1 Week</option>
    //       </select>
    //     </div>

    //     {/* Add Button */}
    //     <button
    //       type="button"
    //       onClick={handleAdd}
    //       className="bg-blue-600 text-white rounded px-4 py-2 text-lg font-bold"
    //     >
    //       +
    //     </button>
    //   </div>

    //   {/* Existing Data List */}
    //   <div className="mb-3">
    //     <h4 className="font-semibold mb-1">Existing Entries:</h4>
    //     {existingPastHistorys.length === 0 ? (
    //       <p className="text-sm text-gray-500">No past history found.</p>
    //     ) : (
    //       <ul className="space-y-2 text-sm text-gray-800">
    //         {existingPastHistorys.map((item, i) => (
    //           <li
    //             key={`existing-${i}`}
    //             className="flex items-center justify-between bg-white p-2 rounded border"
    //           >
    //             <span>
    //               {item.duration} (ID: {item.past_history_data.name})
    //             </span>
    //             <FiTrash2 className="text-gray-400 cursor-not-allowed" title="Cannot delete existing entry" />
    //           </li>
    //         ))}
    //       </ul>
    //     )}
    //   </div>

    //   {/* New Additions */}
    //   {patchReqFormData.past_historys?.length > 0 && (
    //     <div>
    //       <h4 className="font-semibold mb-1">New Entries (to be submitted):</h4>
    //       <ul className="space-y-2 text-sm text-green-800">
    //         {patchReqFormData.past_historys.map((item, i) => {
    //           const matchedHistory = allHistory.find(
    //             (his) => his.id === item.past_history_data
    //           );
    //           return (
    //             <li
    //               key={`new-${i}`}
    //               className="flex items-center justify-between bg-green-50 p-2 rounded border border-green-200"
    //             >
    //               <span>
    //                 {matchedHistory?.name || `ID: ${item.past_history_data}`}
    //                 ({item.duration}) 
    //               </span>
    //               <FiTrash2
    //                 onClick={() => removeToArray(i, 'past_historys')}
    //                 className="text-red-500 cursor-pointer"
    //                 title="Remove this entry"
    //               />
    //             </li>
    //           );
    //         })}
    //       </ul>
    //     </div>
    //   )}
    // </>

<>
  {/* Main Section Container */}
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
    {/* Main Heading */}
    <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">Past History</h3>

    {/* Input & Action Row */}
    <div className="flex flex-wrap md:flex-nowrap gap-4 items-end mb-8">
      {/* Datalist Input */}
      <div className="relative w-full md:w-60">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          History Name
        </label>
        <InputField
          name="past_history_data"
          placeholder="e.g. Cervical"
          value={pastHistoryData}
          onChange={(e) => setPastHistoryData(e.target.value)}
          list="past-history-options"
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <datalist id="past-history-options">
          {allHistory?.map((item, idx) => (
            <option key={item.id || idx} value={item.name}>
              {item.name}
            </option>
          ))}
        </datalist>
      </div>

      {/* Duration Dropdown */}
      <div className="w-full md:w-48">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Duration
        </label>
        <select
          name="duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 transition"
        >
          <option value="" disabled>
            e.g. 3 Mon...
          </option>
          <option value="1 day">1 Day</option>
          <option value="2 days">2 Days</option>
          <option value="3 days">3 Days</option>
          <option value="4 days">4 Days</option>
          <option value="5 days">5 Days</option>
          <option value="6 days">6 Days</option>
          <option value="1 week">1 Week</option>
        </select>
      </div>

      {/* Add Button */}
      <div>
        <button
          type="button"
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition"
        >
          Add
        </button>
      </div>
    </div>

    {/* New Entries */}
    {patchReqFormData.past_historys?.length > 0 && (
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-green-700 mb-3">
          To Be Submitted
        </h4>
        <ul className="space-y-3">
          {patchReqFormData.past_historys.map((item, i) => {
            const matchedHistory = allHistory.find(
              (his) => his.id === item.past_history_data
            );
            return (
              <li
                key={`new-${i}`}
                className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition p-3 rounded-xl border border-green-200"
              >
                <span className="text-sm">
                  {matchedHistory?.name || `ID: ${item.past_history_data}`} (
                  {item.duration})
                </span>
                <FiTrash2
                  onClick={() => removeToArray(i, "past_historys")}
                  className="text-red-500 cursor-pointer hover:text-red-600 transition"
                  title="Remove this entry"
                />
              </li>
            );
          })}
        </ul>
      </div>
    )}

    {/* Existing Entries - Collapsible */}
    <div>
      <button
        onClick={() => setShowExisting(!showExisting)}
        type="button"
        className="flex items-center justify-between w-full font-semibold text-gray-800 text-lg mb-3 focus:outline-none"
      >
        <span>Previously Submitted</span>
        {showExisting ? (
          <FiChevronUp className="text-xl transition-transform" />
        ) : (
          <FiChevronDown className="text-xl transition-transform" />
        )}
      </button>

      {showExisting && (
        <>
          {existingPastHistorys.length === 0 ? (
            <p className="text-sm text-gray-500 ml-1">No past history found.</p>
          ) : (
            <ul className="space-y-3">
              {existingPastHistorys.map((item, i) => (
                <li
                  key={`existing-${i}`}
                  className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition p-3 rounded-xl border border-gray-200"
                >
                  <span className="text-sm">
                    {item.duration} (ID: {item.past_history_data.name})
                  </span>
                  <FiTrash2
                    className="text-gray-400 cursor-not-allowed"
                    title="Cannot delete existing entry"
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  </div>
</>


  );
};

export default PastHistoryInput;
