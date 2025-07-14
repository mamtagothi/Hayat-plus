import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FaPlus, FaTrash } from "react-icons/fa";
import useMedicineVM from "../../../../viewmodels/sub admin/useMedicineVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import InputField from "../../../../components/subadmin/input";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const GivenMedicine = () => {
  const { allMedicine } = useMedicineVM();
  const { addToArray, removeToArray } = useIpdVM();

  const givenMedicines = useSelector(
    (state) => state.ipd.patchReqFormData.given_medicine || []
  );
  const [showPrevious, setShowPrevious] = useState(false);

  // TEMP: Replace this with the real prop or API-loaded previous given data
  const previouslyGiven = useSelector(
    (state) => state.ipd.existingData.given_medicine || []
  );

  const [form, setForm] = useState({
    medicineInput: "",
    quantity: 1,
    doses: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = () => {
    const selectedMedicine = allMedicine.find(
      (m) => m.medicine_name === form.medicineInput
    );
    if (!selectedMedicine || !form.quantity || !form.doses) return;

    const newEntry = {
      medicine_data: selectedMedicine.id,
      quantity: parseInt(form.quantity),
      doses: form.doses,
    };

    addToArray(newEntry, "given_medicine");

    setForm({ medicineInput: "", quantity: 1, doses: "" });
  };

  const handleRemove = (index) => {
    removeToArray(index, "given_medicine");
  };

  return (
    // <div className="space-y-4">
    //   {/* Input Row */}
    //   <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
    //     <div>
    //       <InputField
    //         type="text"
    //         name="medicineInput"
    //         value={form.medicineInput}
    //         onChange={handleChange}
    //         placeholder="Medicine Name"
    //         list="medList"
    //       />
    //       <datalist id="medList">
    //         {allMedicine.map((m) => (
    //           <option key={m.id} value={m.medicine_name} />
    //         ))}
    //       </datalist>
    //     </div>
    //     <div>
    //       <input
    //         type="number"
    //         name="quantity"
    //         value={form.quantity}
    //         min={1}
    //         onChange={handleChange}
    //         className="input border px-3 py-2 rounded w-full"
    //         placeholder="Qty"
    //       />
    //     </div>
    //     <div>
    //       <InputField
    //         type="text"
    //         name="doses"
    //         value={form.doses}
    //         onChange={handleChange}
    //         placeholder="eg. 1-0-1"
    //       />
    //     </div>
    //     <button
    //       type="button"
    //       onClick={handleAdd}
    //       className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center justify-center"
    //     >
    //       <FaPlus className="mr-1" /> Add Medicine
    //     </button>
    //   </div>

    //   {/* Newly Added List */}
    //   {givenMedicines?.length > 0 && (
    //     <div className="space-y-1">
    //       <h3 className="font-medium">Medicines To Be Given:</h3>
    //       {givenMedicines.map((item, i) => {
    //         const med = allMedicine.find((m) => m.id === item.medicine_data);
    //         return (
    //           <div
    //             key={i}
    //             className="flex items-center justify-between bg-green-100 px-4 py-2 rounded"
    //           >
    //             <span>
    //               <strong>{med?.medicine_name}</strong> — Qty: {item.quantity} — Doses: {item.doses}
    //             </span>
    //             <button
    //               className="text-red-600 hover:text-red-800"
    //               onClick={() => handleRemove(i)}
    //             >
    //               <FaTrash />
    //             </button>
    //           </div>
    //         );
    //       })}
    //     </div>
    //   )}

    //   {/* Already Given List */}
    //   {previouslyGiven.length > 0 && (
    //     <div className="space-y-1">
    //       <h3 className="font-medium">Previously Given Medicines:</h3>
    //       {previouslyGiven.map((item, i) => (
    //         <div
    //           key={`old-${i}`}
    //           className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded"
    //         >
    //           <span>
    //             <strong>{item.medicine_data.medicine_name}</strong> — Qty: {item.quantity} — Doses: {item.doses}
    //           </span>
    //         </div>
    //       ))}
    //     </div>
    //   )}
    // </div>

    <>
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-6">
        {/* Section Heading */}
        <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
          Given Medicines
        </h3>

        {/* Input Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          {/* Medicine Input with Datalist */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Medicine
            </label>
            <InputField
              type="text"
              name="medicineInput"
              value={form.medicineInput}
              onChange={handleChange}
              placeholder="Medicine Name"
              list="medList"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <datalist id="medList">
              {allMedicine.map((m) => (
                <option key={m.id} value={m.medicine_name} />
              ))}
            </datalist>
          </div>

          {/* Quantity */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Quantity
            </label>
            <input
              type="number"
              name="quantity"
              value={form.quantity}
              min={1}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Qty"
            />
          </div>

          {/* Dosage */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Dosage
            </label>
            <InputField
              type="text"
              name="doses"
              value={form.doses}
              onChange={handleChange}
              placeholder="e.g. 1-0-1"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Add Button */}
          <div className="flex items-end">
            <button
              type="button"
              onClick={handleAdd}
              className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition w-full flex items-center justify-center"
            >
              <FaPlus className="mr-2" /> Add Medicine
            </button>
          </div>
        </div>

        {/* To Be Given List */}
        {givenMedicines?.length > 0 && (
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-green-700 mb-3">
              To Be Submitted
            </h4>
            <div className="space-y-2">
              {givenMedicines.map((item, i) => {
                const med = allMedicine.find(
                  (m) => m.id === item.medicine_data
                );
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-green-50 p-3 rounded-xl border border-green-200 hover:bg-green-100 transition"
                  >
                    <span className="text-sm text-gray-800">
                      <strong>{med?.medicine_name}</strong> — Qty:{" "}
                      {item.quantity} — Doses: {item.doses}
                    </span>
                    <button
                      className="text-red-600 hover:text-red-800 transition"
                      onClick={() => handleRemove(i)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Previously Given Medicines Dropdown */}
        <div>
          <button
            onClick={() => setShowPrevious((prev) => !prev)}
            type="button"
            className="flex items-center justify-between w-full text-left font-semibold text-gray-800 text-lg mb-3 focus:outline-none"
          >
            <span>Previously Given Medicines</span>
            {showPrevious ? (
              <FiChevronUp className="text-xl" />
            ) : (
              <FiChevronDown className="text-xl" />
            )}
          </button>

          {showPrevious && (
            <>
              {previouslyGiven.length === 0 ? (
                <p className="text-sm text-gray-500 ml-1">
                  No previous medicine records found.
                </p>
              ) : (
                <div className="space-y-2">
                  {previouslyGiven.map((item, i) => (
                    <div
                      key={`old-${i}`}
                      className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200 hover:bg-gray-100 transition"
                    >
                      <span className="text-sm text-gray-800">
                        <strong>{item.medicine_data.medicine_name}</strong> —
                        Qty: {item.quantity} — Doses: {item.doses}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default GivenMedicine;
