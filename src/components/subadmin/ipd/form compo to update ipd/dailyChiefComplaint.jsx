import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM.js";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import useComplaintVM from "../../../../viewmodels/sub admin/useComplaintVM.js";
import { FiChevronUp, FiChevronDown, FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import useFcVM from "../../../../viewmodels/sub admin/useFcVM.js";

const ChiefComplaintsInput = ({
  mode,
  onAddComplaintToFc,
  fcComplaintsPastHistory,
}) => {

  const {
    patchReqFormData,
    existingChiefComplaint,
    addChiefComplaintEntry,
    removeToArray,
  } = useIpdVM();

  const { complaints } = useFcVM();

  const dispatch = useDispatch();

  const { allComplaints, createNewComplaint } = useComplaintVM();

  const [error, setError] = useState("");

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

  const handleAddComplaint = async () => {
    let matched = allComplaints.find((c) => c.name === selectedComplaint);

    if (!matched && selectedComplaint !== "") {
      try {
        matched = await createNewComplaint({ name: selectedComplaint });

        if (matched) {
          matched = matched.payload;
        }
      } catch (error) {
        console.log("getting error in creating new complaint :", error);
      }
    }

    if (mode === "ipd") {
      if (!duration || !matched || !selectedStaff || !condition) {
        setError(
          "Please fill all the fields correctly before adding a complaint."
        );

        setTimeout(() => {
          setError("");
        }, 2000);
        return;
      }

      setError("");
      const newEntry = {
        duration,
        complaints_data: matched.id,
      };

      addChiefComplaintEntry(
        getStartOfDayISO(),
        selectedStaff,
        [newEntry],
        condition
      );

      setDuration("");
      setCondition("");
    } else {
      if (matched === undefined && selectedComplaint !== "") {
        setError("Type a valid complaint");

        setTimeout(() => {
          setError("");
        }, 2000);
        return;
      }
      onAddComplaintToFc(matched.id);
    }

    setSelectedComplaint("");
  };

  return (
    <>
        <h3 className="font-semibold mb-1">Chief Complaint</h3>
      <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-200">

        {/* Input Section */}
<div className="bg-white pt-4 pb-2 rounded-xl">
  {/* Input Section */}
  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
    {/* Staff */}
    {mode === "ipd" && (
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Staff
        </label>
        <select
          value={selectedStaff}
          onChange={(e) => setSelectedStaff(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
        >
          <option value="">Select</option>
          {allStaff?.map((staff) => (
            <option key={staff.id} value={staff.id}>
              {staff.staff_name}
            </option>
          ))}
        </select>
      </div>
    )}

    {/* Complaint */}
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">
        Complaint
      </label>
      <InputField
        value={selectedComplaint}
        onChange={(e) => setSelectedComplaint(e.target.value)}
        placeholder="Complaint"
        list="complaint-options"
        className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
      />
      <datalist id="complaint-options">
        {allComplaints?.map((item) => (
          <option key={item.id} value={item.name} />
        ))}
      </datalist>
    </div>

    {/* Condition */}
    {mode === "ipd" && (
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Condition
        </label>
        <InputField
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="Current condition"
          className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
        />
      </div>
    )}

    {/* Duration */}
    {mode === "ipd" && (
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Duration
        </label>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
        >
          <option value="">Select</option>
          <option value="1 day">1 Day</option>
          <option value="2 days">2 Days</option>
          <option value="3 days">3 Days</option>
          <option value="4 days">4 Days</option>
        </select>
      </div>
    )}

    {/* Add Button */}
    <div className="flex items-end">
      <button
        type="button"
        onClick={handleAddComplaint}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
      >
        Add Complaint
      </button>
    </div>
  </div>
</div>



        {error && (
          <p className="text-red-600 font-medium text-sm md:col-span-5">
            {error}
          </p>
        )}

        {mode === "fc" && complaints.length > 0 && (
          <div className="mt-4">
            <h4 className="text-lg font-semibold text-green-700 mb-2">
              Complaints Added
            </h4>
            {complaints.map((c, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 border rounded-xl bg-green-50 mb-2"
              >
                <span className="text-sm">{c.name}</span>
                <button
                  onClick={() =>
                    dispatch({
                      type: "fc/removeComplaintFromFc",
                      payload: { id: c.id, name: "complaints" },
                    })
                  }
                  className="text-red-500 hover:text-red-700 cursor-pointer"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* To Be Submitted */}
        {mode === "ipd" &&
          patchReqFormData.daily_chief_complaints?.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-green-700 mb-3">
                To Be Submitted
              </h4>
              {patchReqFormData.daily_chief_complaints.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center bg-green-50 hover:bg-green-100 transition p-2 my-1 rounded-xl border border-green-200"
                >
                  <span className="text-xs text-green-900">
                    {item.chief_complaints.map((c, j) => {
                      const matched = allComplaints.find(
                        (cc) => cc.id === c.complaints_data
                      );
                      return (
                        <span key={j}>
                          {matched?.name || `ID: ${c.complaints_data}`} –{" "}
                          {c.duration}
                          {j < item.chief_complaints.length - 1 && ", "}
                        </span>
                      );
                    })}
                  </span>
                  <FiTrash2
                    className="text-red-500 cursor-pointer hover:text-red-600 transition text-sm"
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
            className="flex items-center justify-between w-full font-semibold text-gray-800 text-sm mb-3 focus:outline-none"
          >
            <span>Previously Submitted</span>
            {showExistingChief ? (
              <FiChevronUp className="text-xl transition-transform" />
            ) : (
              <FiChevronDown className="text-xl transition-transform" />
            )}
          </button>

          {/* only show complaint of ipd */}
          {mode === "ipd" && showExistingChief && (
            <>
              {existingChiefComplaint?.length === 0 ? (
                <p className="text-sm text-gray-500 ml-1">
                  No complaints available.
                </p>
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
                          {item.staff_data?.staff_name ||
                            `ID: ${item.staff_data?.id}`}
                        </p>
                      </div>
                      <FiTrash2
                        onClick={() =>
                          removeToArray(i, "daily_chief_complaints")
                        }
                        className="text-gray-400 cursor-not-allowed"
                        title="Cannot delete existing entry"
                      />
                    </div>

                    <ul className="ml-2 text-sm text-gray-800 space-y-2">
                      {item.chief_complaints?.map((c, j) => (
                        <li key={j} className="pl-2 border-l-2 border-blue-500">
                          <strong>Complaint:</strong>{" "}
                          {c.complaints_data?.name ||
                            `ID: ${c.complaints_data?.id}`}{" "}
                          <br />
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

          {/* only show complaint of fc*/}

          {mode === "fc" && showExistingChief && (
            <>
              {fcComplaintsPastHistory?.length === 0 ? (
                <p className="text-sm text-gray-500 ml-1">
                  No complaints available.
                </p>
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 hover:shadow transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-sm text-gray-700 mb-1">
                        <strong>Past Complaints</strong>
                      </p>
                    </div>
                    <FiTrash2
                      className="text-gray-400 cursor-not-allowed"
                      title="Cannot delete existing entry"
                    />
                  </div>

                  <ul className="ml-2 text-sm text-gray-800 space-y-2">
                    {fcComplaintsPastHistory.map((complaint, i) => (
                      <li key={i} className="pl-2 border-l-2 border-blue-500">
                        <strong>Complaint:</strong> {complaint.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default ChiefComplaintsInput;
