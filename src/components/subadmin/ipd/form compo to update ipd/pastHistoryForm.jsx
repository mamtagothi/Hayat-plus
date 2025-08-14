import React, { useState } from "react";
import InputField from "../../../subadmin/input.jsx"; // adjust path as needed
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import { FiChevronDown, FiChevronUp, FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";

const PastHistoryInput = ({
  mode,
  onAddPastHistoryToFc,
  currentComplaints,
  complaintOptions,
  heading,
  removeComplaint,
  PastHistory,
  opdPastHistory,
  addToCurrentPastHistory,
  opdCurrentPastHistory,
  removeCurrentPastHistoryOpd,
}) => {
  const [duration, setDuration] = useState("");
  const [durationInput, setDurationInput] = useState("");
  const [pastHistoryData, setPastHistoryData] = useState("");
  const { addToArray, patchReqFormData, removeToArray, existingPastHistorys } =
    useIpdVM();
  // const { complaintOptions } = useHistoryVM();
  const [showExisting, setShowExisting] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    // Find matching item by name
    const selected = complaintOptions.find(
      (item) => item.name.toLowerCase() === pastHistoryData.toLowerCase()
    );

    if (!selected) {
      setError("Invalid past history name entered");
      setTimeout(() => {
        setError("");
      }, 2000);
      return;
    }
    if (mode === "ipd") {
      if (!duration || !pastHistoryData) {
        setError("Please fill all the fields correctly before adding.");

        setTimeout(() => {
          setError("");
        }, 2000);
        return;
      }
      addToArray(
        {
          duration,
          past_history_data: Number(selected.id), // ✅ use id, not the name
        },
        "past_historys"
      );

      setDuration("");
    } else if (mode === "fc") {
      if (!pastHistoryData) {
        setError("Please fill all the fields correctly before adding.");

        setTimeout(() => {
          setError("");
        }, 2000);
        return;
      }
      onAddPastHistoryToFc(selected.id);
    } else if (mode === "opd") {
      if (!duration || !pastHistoryData) {
        setError("Please fill all the fields correctly before adding.");

        setTimeout(() => {
          setError("");
        }, 2000);
        return;
      }

      addToCurrentPastHistory(pastHistoryData, duration);
    }

    setPastHistoryData("");
  };

  const handleDurationChange = (e) => {
    const value = e.target.value;
    setDurationInput(value);

    // Match "4 day", "4 week", etc., even with partial unit
    const match = value.match(/^(\d+)\s*(\w*)$/i);
    if (match) {
      const number = match[1];
      const unit = match[2].trim();
      if (
        ["Day", "Week", "Month", "Year"].some((u) =>
          u.toLowerCase().startsWith(unit.toLowerCase())
        )
      ) {
        setDuration(`${number} ${unit}`);
      } else {
        setDuration("");
      }
    } else {
      setDuration("");
    }
  };

  return (
    <>
      {/* Main Section Container */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
        {/* Main Heading */}
        <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
          {heading}
        </h3>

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
              {complaintOptions?.map((item, idx) => (
                <option key={item.id || idx} value={item.name}>
                  {item.name}
                </option>
              ))}
            </datalist>
          </div>

          {/* Duration Dropdown */}
          {(mode === "ipd" || mode === "opd") && (
            <div className="w-full md:w-48">
              <InputField
                label="Duration"
                name="duration"
                placeholder="e.g., 4 Day / 4 Week"
                value={durationInput}
                onChange={handleDurationChange}
                list="duration-suggestions"
                type="text"
                className="rounded-xl text-gray-700 transition"
              />

              <datalist id="duration-suggestions">
                {["Day", "Week", "Month", "Year"].map((unit) => {
                  const number = parseInt(durationInput);
                  return !isNaN(number) ? (
                    <option key={unit} value={`${number} ${unit}`} />
                  ) : null;
                })}
              </datalist>
            </div>
          )}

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

        {error && (
          <p className="text-red-600 font-medium text-sm md:col-span-5">
            {error}
          </p>
        )}

        {/* New Entries */}
        {mode === "fc" && currentComplaints?.length > 0 && (
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-green-700 mb-3">
              To Be Submitted
            </h4>
            <ul className="space-y-3">
              {currentComplaints.map((item, i) => {
                return (
                  <li
                    key={`new-${i}`}
                    className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition p-3 rounded-xl border border-green-200"
                  >
                    <span className="text-sm">{item?.name}</span>
                    <FiTrash2
                      onClick={() =>
                        dispatch({
                          type: "fc/removeComplaintFromFc",
                          payload: { id: item.id, name: removeComplaint },
                        })
                      }
                      className="text-red-500 cursor-pointer hover:text-red-600 transition"
                      title="Remove this entry"
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* New Entries */}
        {(mode === "ipd" || mode === "opd") &&
          [
            ...(patchReqFormData.past_historys || []),
            ...(opdCurrentPastHistory || []),
          ]?.length > 0 && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-green-700 mb-3">
                To Be Submitted
              </h4>
              <ul className="space-y-3">
                {[
                  ...(patchReqFormData.past_historys || []),
                  ...(opdCurrentPastHistory || []),
                ].map((item, i) => {
                  const matchedHistory = complaintOptions.find(
                    (his) => his.id == item.past_history_data
                  );

                  return (
                    <li
                      key={`new-${i}`}
                      className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition p-3 rounded-xl border border-green-200"
                    >
                      <span className="text-sm">
                        {matchedHistory?.name || `${item.past_history_data}`} (
                        {item.duration})
                      </span>
                      <FiTrash2
                        onClick={() =>
                          mode === "ipd"
                            ? removeToArray(i, "past_historys")
                            : removeCurrentPastHistoryOpd(i)
                        }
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

          {(mode === "ipd" || mode === "opd") && showExisting && (
            <>
              {[...(existingPastHistorys || []), ...(opdPastHistory || [])]
                .length === 0 ? (
                <p className="text-sm text-gray-500 ml-1">
                  No past history found.
                </p>
              ) : (
                <ul className="space-y-3">
                  {[
                    ...(existingPastHistorys || []),
                    ...(opdPastHistory || []),
                  ].map((item, i) => (
                    <li
                      key={`existing-${i}`}
                      className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition p-3 rounded-xl border border-gray-200"
                    >
                      <span className="text-sm">
                        {item.duration} ({item.past_history_data.name})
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

          {mode === "fc" && showExisting && (
            <>
              {PastHistory.length === 0 ? (
                <p className="text-sm text-gray-500 ml-1">
                  No past history found.
                </p>
              ) : (
                <ul className="space-y-3">
                  {PastHistory.map((item, i) => (
                    <li
                      key={`existing-${i}`}
                      className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition p-3 rounded-xl border border-gray-200"
                    >
                      <span className="text-sm">{item.name}</span>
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
