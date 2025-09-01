import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FaPlus, FaTrash } from "react-icons/fa";
import useMedicineVM from "../../../../viewmodels/sub admin/useMedicineVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import InputField from "../../../../components/subadmin/input";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const GivenMedicine = () => {
  const { allMedicine, createNewMedicine } = useMedicineVM();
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

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = async () => {
    let selectedMedicine = allMedicine.find(
      (m) => m.medicine_name === form.medicineInput
    );

    if (!selectedMedicine) {
      try {
        const res = await createNewMedicine({
          medicine_name: form.medicineInput,
        });
        selectedMedicine = res.payload;
      } catch (error) {
        console.error("getting issue to create medicine", error);
      }
    }
    if (!selectedMedicine || !form.quantity || !form.doses) {
      setError("Please fill all the fields correctly before adding.");

      setTimeout(() => {
        setError("");
      }, 2000);
      return;
    }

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
    <>
        {/* Section Heading */}
        <h3 className="font-semibold mb-1">
          Given Medicines
        </h3>
      <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-200">

<div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
  {/* Medicine */}
  <div>
    <label className="block text-xs font-medium text-gray-600 mb-1">
      Medicine
    </label>
    <InputField
      type="text"
      name="medicineInput"
      value={form.medicineInput}
      onChange={handleChange}
      placeholder="Medicine Name"
      list="medList"
      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
    />
    <datalist id="medList">
      {allMedicine.map((m) => (
        <option key={m.id} value={m.medicine_name} />
      ))}
    </datalist>
  </div>

  {/* Quantity */}
  <div>
    <label className="block text-xs font-medium text-gray-600 mb-1">
      Quantity
    </label>
    <input
      type="number"
      name="quantity"
      value={form.quantity}
      min={1}
      onChange={handleChange}
      placeholder="Qty"
      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
    />
  </div>

  {/* Dosage */}
  <div>
    <label className="block text-xs font-medium text-gray-600 mb-1">
      Dosage
    </label>
    <InputField
      type="text"
      name="doses"
      value={form.doses}
      onChange={handleChange}
      placeholder="e.g. 1-0-1"
      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
    />
  </div>

  {/* Add Button */}
  <div className="flex items-end">
    <button
      type="button"
      onClick={handleAdd}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition flex items-center justify-center"
    >
      <FaPlus className="mr-1 text-sm" /> Add Medicine
    </button>
  </div>
</div>



        {error && (
          <p className="text-red-600 font-medium text-sm md:col-span-5">
            {error}
          </p>
        )}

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

        <div>
          <button
            onClick={() => setShowPrevious((prev) => !prev)}
            type="button"
            className="flex items-center justify-between w-full text-left font-semibold text-gray-800 text-sm mb-3 focus:outline-none"
          >
            <span>Previously Given Medicines</span>
            {showPrevious ? (
              <FiChevronUp className="text-lg" />
            ) : (
              <FiChevronDown className="text-lg" />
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
                      <span className="text-xs text-gray-800">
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
