import { useEffect, useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { apiGet } from "../../../utils/apiUtils";
import API_ENDPOINTS from "../../../api/apiConfig";
import InputField from "../../../components/subadmin/input.jsx";
import { IoMdArrowRoundBack } from "react-icons/io";
import useIpdVM from "../../../viewmodels/sub admin/useIpdVM.js";
import useBedVM from "../../../viewmodels/sub admin/useBedVM.js";
import AddBedModal from "./Add bed pop up/bedForm.jsx";
import PastHistoryInput from "./form compo to update ipd/pastHistoryForm.jsx";
import ChiefComplaintsInput from "./form compo to update ipd/dailyChiefComplaint.jsx";
import GenralExamination from "./form compo to update ipd/genralExamination.jsx";
import SystematicExamination from "./form compo to update ipd/systematicExamination.jsx";
import DailyExamination from "./form compo to update ipd/dailyExamination.jsx";

function AddIpdForm({ onBack, readOnly, heading }) {
  const {
    addIpd,
    formData,
    clearFormData,
    inputFieldsForNameAgeDataTime,
    inputFieldsForReferByReferDate,
    inputFieldsForSr_noDate,
    handleChange,
  } = useIpdVM();
  const { vacantBeds, removeBed, clearForm, allBeds } = useBedVM();

  const [doctors, setDoctors] = useState([]);
  const [showBedForm, setShowBedForm] = useState(false);

  const onClose = () => {
    setShowBedForm(false);
    clearForm();
  };

  useEffect(() => {
    const fetchDoctors = async () => {
      const res = await apiGet(API_ENDPOINTS.DOCTORS);
      setDoctors(res.data || []);
    };

    fetchDoctors();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData, "this is the payload");

    if (readOnly) {
      return;
    }
    addIpd(formData)
      .unwrap()
      .then(() => {
        clearFormData();
        onBack();
      })
      .catch((err) => {
        console.error("Error:", err);
      });
  };

  return (
    <>
      {showBedForm && <AddBedModal onClose={onClose} />}
      <div className="p-4 bg-white min-h-screen">
        <button
          type="button"
          onClick={() => onBack()}
          className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">{heading}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inputFieldsForSr_noDate.map((field) => (
                <InputField
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  readOnly={readOnly}
                />
              ))}
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Bed</label>
              <div className="flex items-center gap-2">
                <select
                  name="bed_data"
                  value={formData.bed_data}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  disabled={readOnly}
                >
                  <option value="" className="text-gray-600">
                    Select a bed
                  </option>
                  {(readOnly ? allBeds : vacantBeds).map((bed) => (
                    <option key={bed.id} value={bed.id}>
                      {bed.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-md"
                  onClick={() => setShowBedForm(true)}
                >
                  <FiPlus />
                </button>
                <button
                  type="button"
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md"
                  onClick={() => removeBed(formData.bed_data)}
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 ${
                readOnly ? "hidden" : "block"
              }`}
            >
              {inputFieldsForReferByReferDate.map((field) => (
                <InputField
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  readOnly={readOnly}
                />
              ))}
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Doctor</label>
              <select
                name="doctor_data"
                value={formData.doctor_data}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                disabled={readOnly}
              >
                <option value="">Select a doctor</option>
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.doctor_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inputFieldsForNameAgeDataTime.map((field) => (
                <InputField
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  readOnly={readOnly}
                />
              ))}
              <div>
                <label className="block text-gray-600 mb-1">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  disabled={readOnly}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  {/* <option value="Other">Other</option> */}
                </select>
              </div>
              <InputField
                label="Mobile No."
                name="mobile"
                type="tel"
                value={formData.mobile}
                onChange={handleChange}
                maxLength={10}
                placeholder="Enter mobile number"
                readOnly={readOnly}
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                placeholder="Enter patient's address"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-blue-500"
              />
            </div>

            {readOnly && (
              <>
                <PastHistoryInput /> <ChiefComplaintsInput />
                <GenralExamination />
                <SystematicExamination />
                <DailyExamination />
              </>
            )}

            <div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium shadow"
              >
                Add IPD
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddIpdForm;
