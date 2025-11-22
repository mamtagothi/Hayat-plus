import BackBtn from "../../../../components/BackBtn.jsx";
import InputField from "../../input.jsx";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import useDischargeIpdVM from "../../../../viewmodels/sub admin/useDischargeIpdVM.js";
import ProvisonalDiagnosis from "../form compo to update ipd/provisonalDiagnosis.jsx";

function DischargeCertificate({ patient, onBack }) {
  console.log(patient);
  const { inputFieldsForSr_noDate, inputFieldsForNameAgeDataTime } = useIpdVM();
  const { formData, handleChange } = useDischargeIpdVM();

  const handleSubmit = () => {};

  return (
    <div className="p-6">
      <BackBtn heading={"Discharge Certificate"} onBack={onBack} />
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            {inputFieldsForSr_noDate.map((field) => (
              <InputField
                key={field.name}
                required={true}
                label={field.label}
                name={field.name}
                type={field.type}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
              />
            ))}
          </div>

          {/* Name, Age, Date/Time, Gender, Mobile, Address */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
            {inputFieldsForNameAgeDataTime.map((field) => (
              <InputField
                key={field.name}
                required={true}
                label={field.label}
                name={field.name}
                type={field.type}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
              />
            ))}

            {/* Gender */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Gender
              </label>
              <select
                name="gender"
                required={true}
                value={formData.gender}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            {/* Mobile */}
            <InputField
              label="Mobile No."
              name="mobile"
              type="tel"
              required={true}
              maxLength={10}
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
            />

            {/* Address */}
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                required={true}
                onChange={handleChange}
                rows="3"
                placeholder="Enter patient's address"
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
              />
            </div>
          </div>
        </div>
        <ProvisonalDiagnosis mode={"discharge"}/>
      </form>
    </div>
  );
}

export default DischargeCertificate;
