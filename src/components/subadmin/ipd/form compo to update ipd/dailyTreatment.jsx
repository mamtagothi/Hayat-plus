import React, { useState } from "react";
import { useSelector } from "react-redux";
import useMedicineVM from "../../../../viewmodels/sub admin/useMedicineVM";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import InputField from "../../../../components/subadmin/input.jsx";
import { FaPlus, FaTrash } from "react-icons/fa";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const DailyTreatment = () => {
  const { allMedicine } = useMedicineVM();
  const { allStaff } = useStaffVM();
  const dailyTreatments = useSelector(
    (state) => state.ipd.patchReqFormData.daily_given_treatment
  );
  const [showPrevious, setShowPrevious] = useState(false);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTreatment = () => {
    if (
      !form.staff_data ||
      !form.medicineInput ||
      !form.quantity ||
      !form.dosage
    )
      return;

    const selectedMedicine = allMedicine.find(
      (m) => m.medicine_name === form.medicineInput
    );
    if (!selectedMedicine) return;

    const staffId = parseInt(form.staff_data);
    const now = new Date().toISOString();

    const newTreatment = {
      dosage: form.dosage,
      quantity: parseInt(form.quantity),
      medicine_data: selectedMedicine.id,
    };

    // NEW: Use reducer instead of direct mutation
    updateTreatment({
      datetime: now,
      staff_id: staffId,
      treatment: newTreatment,
    });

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
    // <div className="border rounded-md p-4 space-y-4 bg-white shadow">
    //   <h2 className="text-lg font-semibold">Daily Treatment</h2>

    //   <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
    //     {/* Staff select */}
    //     <div className="col-span-1">
    //       <select
    //         value={form.staff_data}
    //         onChange={handleChange}
    //         name="staff_data"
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

    //     {/* Medicine input with datalist */}
    //     <div className="col-span-1">
    //       <InputField
    //         type="text"
    //         name="medicineInput"
    //         value={form.medicineInput}
    //         onChange={handleChange}
    //         placeholder="eg. Renocrit 10000"
    //         list="medicineSuggestions"
    //       />
    //       <datalist id="medicineSuggestions">
    //         {allMedicine.map((m) => (
    //           <option key={m.id} value={m.medicine_name} />
    //         ))}
    //       </datalist>
    //     </div>

    //     {/* Quantity select */}
    //     <div className="col-span-1">
    //       <select
    //         name="quantity"
    //         value={form.quantity}
    //         onChange={handleChange}
    //         className="input border px-4 py-2 rounded w-full"
    //       >
    //         {[...Array(10)].map((_, i) => (
    //           <option key={i + 1} value={i + 1}>
    //             {i + 1}
    //           </option>
    //         ))}
    //       </select>
    //     </div>

    //     {/* Dosage input */}
    //     <div className="col-span-1 flex gap-2 items-end">
    //       <InputField
    //         type="text"
    //         name="dosage"
    //         value={form.dosage}
    //         onChange={handleChange}
    //         placeholder="eg. 1-0-1"
    //       />
    //       <button
    //         type="button"
    //         onClick={handleAddTreatment}
    //         className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700"
    //       >
    //         <FaPlus />
    //       </button>
    //     </div>
    //   </div>

    //   {/* Treatment list */}
    //   <div className="mt-6">
    //     {dailyTreatments?.length > 0 ? (
    //       <div className="border-t pt-4 space-y-3">
    //         {dailyTreatments.map((entry, mainIndex) => (
    //           <div key={mainIndex}>
    //             <p className="text-sm font-medium text-gray-600">
    //               {new Date(entry.datetime).toLocaleString()} —{" "}
    //               <span className="font-semibold">
    //                 {entry.staff_id?.staff_name}
    //               </span>
    //             </p>
    //             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-2">
    //               {entry.given_treatment.map((treat, subIndex) => (
    //                 <div
    //                   key={subIndex}
    //                   className="flex items-center justify-between bg-gray-100 p-2 rounded"
    //                 >
    //                   <div>
    //                     <p className="font-medium">
    //                       {treat.medicine_data?.medicine_name}
    //                     </p>
    //                     <p className="text-sm text-gray-600">
    //                       Qty: {treat.quantity} | Dosage: {treat.dosage}
    //                     </p>
    //                   </div>
    //                   <button
    //                     onClick={() => handleDelete(mainIndex, subIndex)}
    //                     className="text-red-600 hover:text-red-800"
    //                   >
    //                     <FaTrash />
    //                   </button>
    //                 </div>
    //               ))}
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //     ) : (
    //       <p className="text-sm text-gray-500">No treatments added yet.</p>
    //     )}
    //   </div>

    //   {/* Treatment Table View */}
    //   <div className="mt-6">
    //     <h3 className="text-md font-semibold mb-2">Previous Treatments</h3>

    //     {existingDailyTreatment?.length > 0 ? (
    //       <div className="overflow-x-auto border rounded-md">
    //         <table className="min-w-full divide-y divide-gray-200 text-sm">
    //           <thead className="bg-gray-100 text-gray-700">
    //             <tr>
    //               <th className="px-4 py-2 text-left">Date & Time</th>
    //               <th className="px-4 py-2 text-left">Staff</th>
    //               <th className="px-4 py-2 text-left">Medicine</th>
    //               <th className="px-4 py-2 text-left">Quantity</th>
    //               <th className="px-4 py-2 text-left">Dosage</th>
    //               <th className="px-4 py-2 text-left">Action</th>
    //             </tr>
    //           </thead>
    //           <tbody className="divide-y divide-gray-100">
    //             {existingDailyTreatment.map((entry, mainIndex) =>
    //               entry.given_treatment.map((treat, subIndex) => (
    //                 <tr
    //                   key={`${mainIndex}-${subIndex}`}
    //                   className="hover:bg-gray-50"
    //                 >
    //                   <td className="px-4 py-2">
    //                     {new Date(entry.datetime).toLocaleString()}
    //                   </td>
    //                   <td className="px-4 py-2">
    //                     {entry.staff_id?.staff_name || "N/A"}
    //                   </td>
    //                   <td className="px-4 py-2">
    //                     {treat.medicine_data?.medicine_name || "N/A"}
    //                   </td>
    //                   <td className="px-4 py-2">{treat.quantity}</td>
    //                   <td className="px-4 py-2">{treat.dosage || "-"}</td>
    //                   <td className="px-4 py-2">
    //                     <button
    //                       // onClick={() => handleDelete(mainIndex, subIndex)}
    //                       className="text-red-600 hover:text-red-800 cursor-no-drop"
    //                       title="Delete"
    //                     >
    //                       <FaTrash />
    //                     </button>
    //                   </td>
    //                 </tr>
    //               ))
    //             )}
    //           </tbody>
    //         </table>
    //       </div>
    //     ) : (
    //       <p className="text-sm text-gray-500">No treatments recorded yet.</p>
    //     )}
    //   </div>
    // </div>

    <>
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-6">
        {/* Heading */}
        <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
          Daily Treatment
        </h3>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Staff Dropdown */}
          <div className="col-span-1">
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Staff
            </label>
            <select
              value={form.staff_data}
              onChange={handleChange}
              name="staff_data"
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

          {/* Medicine Input */}
          <div className="col-span-1">
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Medicine
            </label>
            <InputField
              type="text"
              name="medicineInput"
              value={form.medicineInput}
              onChange={handleChange}
              placeholder="e.g. Renocrit 10000"
              list="medicineSuggestions"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <datalist id="medicineSuggestions">
              {allMedicine.map((m) => (
                <option key={m.id} value={m.medicine_name} />
              ))}
            </datalist>
          </div>

          {/* Quantity */}
          <div className="col-span-1">
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Quantity
            </label>
            <select
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          {/* Dosage and Add */}
          <div className="col-span-1 flex gap-2 items-end">
            <div className="w-full">
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Dosage
              </label>
              <InputField
                type="text"
                name="dosage"
                value={form.dosage}
                onChange={handleChange}
                placeholder="e.g. 1-0-1"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
            <button
              type="button"
              onClick={handleAddTreatment}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
            >
              <FaPlus />
            </button>
          </div>
        </div>

        {/* New Treatments (for today) */}
        {dailyTreatments?.length > 0 && (
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-green-700 mb-3">
              To Be Submitted
            </h4>
            {dailyTreatments.map((entry, mainIndex) => (
              <div key={mainIndex} className="mb-4">
                <p className="text-sm font-medium text-gray-600">
                  {new Date(entry.datetime).toLocaleString()} —{" "}
                  <span className="font-semibold">
                    {entry.staff_id?.staff_name}
                  </span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {entry.given_treatment.map((treat, subIndex) => (
                    <div
                      key={subIndex}
                      className="flex justify-between items-center bg-green-50 p-3 rounded-xl border border-green-200 hover:bg-green-100 transition"
                    >
                      <div>
                        <p className="font-medium">
                          {treat.medicine_data?.medicine_name}
                        </p>
                        <p className="text-sm text-gray-600">
                          Qty: {treat.quantity} | Dosage: {treat.dosage}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(mainIndex, subIndex)}
                        className="text-red-600 hover:text-red-800 transition"
                      >
                        <FaTrash />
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
            className="flex items-center justify-between w-full font-semibold text-gray-800 text-lg mb-3 focus:outline-none"
          >
            <span>Previous Treatments</span>
            {showPrevious ? (
              <FiChevronUp className="text-xl" />
            ) : (
              <FiChevronDown className="text-xl" />
            )}
          </button>

          {showPrevious && (
            <>
              {existingDailyTreatment?.length > 0 ? (
                <div className="overflow-x-auto border rounded-xl">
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
    </>
  );
};

export default DailyTreatment;
