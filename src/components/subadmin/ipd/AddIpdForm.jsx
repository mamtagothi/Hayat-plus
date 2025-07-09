import { useEffect, useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { apiGet } from "../../../utils/apiUtils";
import API_ENDPOINTS from "../../../api/apiConfig";
import InputField from "../../../components/subadmin/input.jsx";
import { IoMdArrowRoundBack } from "react-icons/io";
import useIpdVM from "../../../viewmodels/sub admin/useIpdVM.js";

function AddIpdForm({ onBack }) {
  const { addIpd, formData, updateFormField, resetFormData } = useIpdVM();

  const [beds, setBeds] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchBeds = async () => {
      const res = await apiGet(API_ENDPOINTS.BEDS);
      setBeds(res.data || []);
    };

    const fetchDoctors = async () => {
      const res = await apiGet(API_ENDPOINTS.DOCTORS);
      setDoctors(res.data || []);
    };

    fetchBeds();
    fetchDoctors();
  }, []);


const handleChange = (e) => {
  const { name, value } = e.target;

  const numericFields = ["age", "mobile"];
  const newValue = numericFields.includes(name) ? Number(value) : value;

  let finalValue = newValue;

  if (name === "datetime_admission") {
    finalValue = value.replace("T", " ") + ":00";
  }

  updateFormField( name, finalValue );
};

const handleSubmit = (e) => {
  e.preventDefault();

  addIpd(formData)
    .unwrap()
    .then(() => {
        resetFormData();
        onBack();
    })
    .catch((err) => {
      console.error("Error:", err);
    });
};

  return (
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
          <h2 className="text-3xl font-bold text-gray-800">Add IPD</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Sr. No."
              name="sr_no"
              value={formData.sr_no}
              onChange={handleChange}
            />
            <InputField
              label="Date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Bed</label>
            <div className="flex items-center gap-2">
              <select
                name="bed_data"
                value={formData.bed_data}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="" className="text-gray-600">
                  Select a bed
                </option>
                {beds.map((bed) => (
                  <option key={bed.id} value={bed.id}>
                    {bed.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-md"
              >
                <FiPlus />
              </button>
              <button
                type="button"
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <InputField
              label="Referred By"
              name="referred_by"
              value={formData.referred_by}
              onChange={handleChange}
              placeholder="Enter referred person's name"
            />

            <InputField
              label="Date of Refer"
              name="date_of_refer"
              type="date"
              value={formData.date_of_refer}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Doctor</label>
            <select
              name="doctor_data"
              value={formData.doctor_data}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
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
            <InputField
              label="Patient Name"
              name="patient_name"
              value={formData.patient_name}
              onChange={handleChange}
            />
            <InputField
              label="Age"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
            />
            <InputField
              label="Admission Date & Time"
              type="datetime-local"
              name="datetime_admission"
              value={formData.datetime_admission}
              onChange={handleChange}
            />
            <div>
              <label className="block text-gray-600 mb-1">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <InputField
              label="Mobile No."
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              maxLength={10}
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-600">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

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
  );
}

export default AddIpdForm;
