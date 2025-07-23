// src/components/forms/PatientConditionForm.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../../../components/subadmin/input.jsx";
import { setFcForm } from "../../../models/sub admin/fcSlice.js";

const PatientConditionForm = () => {
  const dispatch = useDispatch();
  const patientCondition = useSelector(
    (state) => state.fc.fcForm.patient_condition
  );

  const handleInputChange = (name, value) => {
    dispatch(
      setFcForm({
        name: "patient_condition",
        value: {
          ...patientCondition,
          [name]: value,
        },
      })
    );
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    handleInputChange(name, checked);
  };

  return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
      {/* Heading */}
      <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">
        Examination and Investigation
      </h3>

      {/* Input Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <InputField
          label="Blood Pressure"
          name="blood_pressure"
          value={patientCondition.blood_pressure}
          onChange={(e) => handleInputChange("blood_pressure", e.target.value)}
          placeholder="BL..."
          className="rounded-xl"
        />
        <InputField
          label="Pulse"
          name="pulse"
          value={patientCondition.pulse}
          onChange={(e) => handleInputChange("pulse", e.target.value)}
          placeholder="Pu..."
          className="rounded-xl"
        />
        <InputField
          label="Blood Sugar"
          name="blood_sugar"
          value={patientCondition.blood_sugar}
          onChange={(e) =>
            handleInputChange("blood_sugar", e.target.value)
          }
          placeholder="Su..."
          className="rounded-xl"
        />
        <InputField
          label="ECG"
          name="ECG"
          value={patientCondition.ECG}
          onChange={(e) => handleInputChange("ECG", e.target.value)}
          placeholder="ECG"
          className="rounded-xl"
        />
        <InputField
          label="Temp."
          name="temperature"
          value={patientCondition.temperature}
          onChange={(e) =>
            handleInputChange("temperature", e.target.value)
          }
          placeholder="AFEBRILE"
          className="rounded-xl"
        />
      </div>

      {/* Checkbox Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[
          "poller",
          "cyanosis",
          "clubbing",
          "LAP",
          "icterus",
          "edema_feet",
        ].map((key) => (
          <label
            key={key}
            className="flex items-center space-x-2 text-sm text-gray-700"
          >
            <input
              type="checkbox"
              name={key}
              checked={patientCondition[key]}
              onChange={handleCheckboxChange}
              className="w-4 h-4 rounded border-gray-300 focus:ring-blue-500"
            />
            <span className="capitalize">
              {key === "poller"
                ? "Pallor"
                : key === "edema_feet"
                ? "EdemaFeet"
                : key}
            </span>
          </label>
        ))}
      </div>
    </div>

  );
};

export default PatientConditionForm;
