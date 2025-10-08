import React, { useState } from "react";
import { useSelector } from "react-redux";
import useMedicineVM from "../../../../viewmodels/sub admin/useMedicineVM";
import InputField from "../../../../components/subadmin/input.jsx";
import { FaTrash } from "react-icons/fa";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useDispatch } from "react-redux";

const DailyTreatment = ({ commonStaff, mode }) => {
  const { allMedicine } = useMedicineVM();
  const dailyTreatments = useSelector(
    (state) =>
      state[mode === "ipd" ? "ipd" : "DailyRound"].patchReqFormData
        .daily_given_treatment
  );
  const [showPrevious, setShowPrevious] = useState(false);
  const [error, setError] = useState("");

  const existingDailyTreatment = useSelector(
    (state) => state.ipd.existingData.daily_given_treatment
  );
  const { updateTreatment, deleteTreatment } = useIpdVM();

  const [form, setForm] = useState({
    staff_data: "",
    medicineInput: "",
    quantity: "1",
    dosage: "",
  });

  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTreatment = () => {
    if (!commonStaff || !form.medicineInput || !form.quantity || !form.dosage) {
      setError("Please fill all the fields correctly before adding.");

      setTimeout(() => {
        setError("");
      }, 2000);
      return;
    }

    const selectedMedicine = allMedicine.find(
      (m) => m.medicine_name === form.medicineInput
    );
    if (!selectedMedicine) return;

    const staffId = parseInt(commonStaff);
    const now = new Date().toISOString();

    const newTreatment = {
      dosage: form.dosage,
      quantity: parseInt(form.quantity),
      medicine_data: selectedMedicine.id,
    };

    //! putting only if else because only using for the ipd and daily round
    // NEW: Use reducer instead of direct mutation
    if (mode === "daily_round") {
      dispatch({
        type: "DailyRound/add_daily_given_treatmentToPayload",
        payload: { given_treatment: [newTreatment] },
      });
    } else {
      updateTreatment({
        datetime: now,
        staff_id: staffId,
        treatment: newTreatment,
      });
    }

    setForm((prev) => ({
      ...prev,
      medicineInput: "",
      quantity: "1",
      dosage: "",
    }));
  };

  const handleDelete = (mainIndex, subIndex) => {
    if (window.confirm("Are you sure you want to delete this treatment?")) {
      deleteTreatment(mainIndex, subIndex);
    }
  };

  return (
    <div>
      {/* Heading */}
      <h3 className="font-semibold mb-1">Daily Treatment</h3>
      <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-200">
        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-6">
          {/* Staff Dropdown */}
          {/* //! hidding staff dropdown as staff is being selected at the top of the form now */}
          {/* <div className="col-span-1 hidden">
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              Staff
            </label>
            <select
            type="hidden"
              value={form.staff_data}
              onChange={handleChange}
              name="staff_data"
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
            >
              <option value="">Select Staff</option>
              {allStaff?.map((staff) => (
                <option key={staff.id} value={staff.id}>
                  {staff.staff_name}
                </option>
              ))}
            </select>
          </div> */}

          {/* Medicine Input */}
          <div className="col-span-1">
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              Medicine
            </label>
            <InputField
              type="text"
              name="medicineInput"
              value={form.medicineInput}
              onChange={handleChange}
              placeholder="e.g. Renocrit 10000"
              list="medicineSuggestions"
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
            />
            <datalist id="medicineSuggestions">
              {allMedicine.map((m) => (
                <option key={m.id} value={m.medicine_name} />
              ))}
            </datalist>
          </div>

          {/* Quantity */}
          <div className="col-span-1">
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              Quantity
            </label>
            <select
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
            >
              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          {/* Dosage */}
          <div className="col-span-1">
            <label className="text-xs font-medium text-gray-500 block">
              Dosage
            </label>
            <InputField
              type="text"
              name="dosage"
              value={form.dosage}
              onChange={handleChange}
              placeholder="e.g. 1-0-1"
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>
        </div>
        {/* Add Button */}
        <div className="flex items-end mb-4">
          <button
            type="button"
            onClick={handleAddTreatment}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
          >
            + Add Treatment
          </button>
        </div>

        {error && (
          <p className="text-red-600 font-medium text-sm md:col-span-5">
            {error}
          </p>
        )}

        {/* New Treatments (for today) */}
        {dailyTreatments?.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-green-700 mb-3">
              To Be Submitted
            </h4>
            {dailyTreatments.map((entry, mainIndex) => (
              <div key={mainIndex} className="mb-1">
                <p className="text-xs font-medium text-gray-600">
                  {new Date(entry.datetime).toLocaleString()} —{" "}
                  <span className="font-semibold">
                    {entry.staff_id?.staff_name}
                  </span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 mt-2">
                  {entry.given_treatment.map((treat, subIndex) => (
                    <div
                      key={subIndex}
                      className="flex justify-between items-center bg-green-50 p-3 rounded-lg border border-green-200 hover:bg-green-100 transition"
                    >
                      <div>
                        <p className="font-medium">
                          {treat.medicine_data?.medicine_name}
                        </p>
                        <p className="text-xs text-gray-600">
                          Qty: {treat.quantity} | Dosage: {treat.dosage}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          mode === "ipd"
                            ? handleDelete(mainIndex, subIndex)
                            : dispatch({
                                type: "DailyRound/removeAdd_daily_given_treatmentFromPayload",
                                payload: mainIndex,
                              });
                        }}
                        className="text-red-600 hover:text-red-800 transition"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Previous Treatments Dropdown */}
        <div>
          <button
            onClick={() => setShowPrevious((prev) => !prev)}
            type="button"
            className="flex items-center justify-between w-full font-semibold text-gray-800 text-sm focus:outline-none"
          >
            <span>Previously Submitted</span>
            {showPrevious ? (
              <FiChevronUp className="text-lg" />
            ) : (
              <FiChevronDown className="text-lg" />
            )}
          </button>

          {showPrevious && (
            <>
              {existingDailyTreatment?.length > 0 ? (
                <div className="overflow-x-auto border rounded-xl mt-2">
                  <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-4 py-2 text-left">Date & Time</th>
                        <th className="px-4 py-2 text-left">Staff</th>
                        <th className="px-4 py-2 text-left">Medicine</th>
                        <th className="px-4 py-2 text-left">Quantity</th>
                        <th className="px-4 py-2 text-left">Dosage</th>
                        <th className="px-4 py-2 text-left">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {existingDailyTreatment.map((entry, mainIndex) =>
                        entry.given_treatment.map((treat, subIndex) => (
                          <tr
                            key={`${mainIndex}-${subIndex}`}
                            className="hover:bg-gray-50"
                          >
                            <td className="px-4 py-2">
                              {new Date(entry.datetime).toLocaleString()}
                            </td>
                            <td className="px-4 py-2">
                              {entry.staff_id?.staff_name || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {treat.medicine_data?.medicine_name || "N/A"}
                            </td>
                            <td className="px-4 py-2">{treat.quantity}</td>
                            <td className="px-4 py-2">{treat.dosage || "-"}</td>
                            <td className="px-4 py-2">
                              <button
                                className="text-red-600 hover:text-red-800 cursor-not-allowed"
                                title="Delete"
                              >
                                <FaTrash />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm text-gray-500 ml-1">
                  No treatments recorded yet.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DailyTreatment;
