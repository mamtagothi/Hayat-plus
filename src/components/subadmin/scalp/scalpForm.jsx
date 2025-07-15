import React from "react";
import InputField from "../../../components/subadmin/input.jsx";
import useBedVM from "../../../viewmodels/sub admin/useBedVM";
import useScalpVM from "../../../viewmodels/sub admin/useScalpVM.js";
import useDoctorVM from "../../../viewmodels/sub admin/useDoctorVM.js";
import { IoMdArrowRoundBack } from "react-icons/io";

const AddScalpForm = ({ onBack }) => {
  const { formData } = useScalpVM();
  const { vacantBeds, updateBedStatus } = useBedVM();
  const { handleFormChange, createScalpData } = useScalpVM();
  const { allDoctor } = useDoctorVM();

  const handleSubmit = (e) => {
    e.preventDefault();
  
    createScalpData(formData)
      .unwrap()
      .then(() => {
        updateBedStatus({id: formData.bed_data, data: {"status": "occupied"}})
        onBack();
      })
      .catch((error) => {
        console.error("Scalp creation failed:", error);
      });
  };

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Back Button */}
      <div className="mb-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="max-w-4xl mx-auto rounded-xl space-y-6">
          {/* Form Starts */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-blue-700">Add Scalp</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              name="sr_no"
              value={formData.sr_no}
              onChange={(e) => handleFormChange("sr_no", e.target.value)}
              placeholder="Sr No"
              label="SR No."
              required={true}
            />
            <InputField
              name="date"
              type="date"
              value={formData.date}
              onChange={(e) => handleFormChange("date", e.target.value)}
              placeholder="Select Date"
              label="Date"
              required={true}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-1">
              <label className="text-sm text-gray-600">Select Bed</label>
              <select
                name="bed_data"
                value={formData.bed_data}
                onChange={(e) =>
                  handleFormChange("bed_data", Number(e.target.value))
                }
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="">Select Bed</option>
                {vacantBeds.map((bed) => (
                  <option key={bed.id} value={bed.id}>
                    {bed.name} - {bed.bed_number}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm text-gray-600">Select Doctor</label>
              <select
                name="doctor_data"
                value={formData.doctor_data}
                onChange={(e) =>
                  handleFormChange("doctor_data", Number(e.target.value))
                }
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="">Select Doctor</option>
                {allDoctor.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.doctor_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <InputField
            name="patient_name"
            label="Patient Name"
            value={formData.patient_name}
            onChange={(e) => handleFormChange("patient_name", e.target.value)}
            placeholder="Enter patient name"
            required={true}
          />

          <InputField
            name="datetime_admission"
            type="datetime-local"
            label="Admission Date & Time"
            value={formData.datetime_admission}
            onChange={(e) =>
              handleFormChange("datetime_admission", e.target.value)
            }
            placeholder="Enter admission date and time"
            required={true}
          />

          <InputField
            name="address"
            label="Address"
            value={formData.address}
            onChange={(e) => handleFormChange("address", e.target.value)}
            placeholder="Enter address"
            required={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              name="age"
              label="Age"
              type="number"
              value={formData.age}
              onChange={(e) => handleFormChange("age", Number(e.target.value))}
              placeholder="Enter age"
              required={true}
            />

            <div className="flex flex-col space-y-1">
              <label className="text-sm text-gray-600">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={(e) => handleFormChange("gender", e.target.value)}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <InputField
            label="Mobile Number"
            name="mobile"
            type="tel"
            value={formData.mobile}
            onChange={(e) => handleFormChange("mobile", Number(e.target.value))}
            placeholder="Enter mobile number"
            inputMode="numeric"
            maxLength={10}
            required={true}
          />

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition text-lg font-medium"
            >
              Add Scalp
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddScalpForm;
