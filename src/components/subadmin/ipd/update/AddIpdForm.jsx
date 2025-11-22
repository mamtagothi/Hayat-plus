import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import InputField from "../../input.jsx";
import { IoMdArrowRoundBack } from "react-icons/io";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import useBedVM from "../../../../viewmodels/sub admin/useBedVM.js";
import AddBedModal from "../../bed/Add bed pop up/bedForm.jsx";
import PastHistoryInput from "../form compo to update ipd/pastHistoryForm.jsx";
import ChiefComplaintsInput from "../form compo to update ipd/dailyChiefComplaint.jsx";
import GenralExamination from "../form compo to update ipd/genralExamination.jsx";
import SystematicExamination from "../form compo to update ipd/systematicExamination.jsx";
import DailyTreatment from "../form compo to update ipd/dailyTreatment.jsx";
import { useDispatch, useSelector } from "react-redux";
import { resetPatchReqFormData } from "../../../../models/sub admin/ipd slice/ipdSlice.js";
import useDoctorVM from "../../../../viewmodels/sub admin/useDoctorVM.js";
import useHistoryVM from "../../../../viewmodels/sub admin/useHIstoryVM.js";
import ProvisonalDiagnosis from "../form compo to update ipd/provisonalDiagnosis.jsx";
import PersonalHo from "../form compo to update ipd/personalHo.jsx";
import Staff from "./staffOptions.jsx";

function AddIpdForm({ onBack, readOnly, heading }) {
  const {
    addIpd,
    formData,
    clearFormData,
    inputFieldsForNameAgeDataTime,
    inputFieldsForReferByReferDate,
    inputFieldsForSr_noDate,
    handleChange,
    updateIpdData,
    patchReqFormData,
    changeStatus
  } = useIpdVM();
  const { vacantBeds, removeBed, clearForm, allBeds, updateBedStatus } =
    useBedVM();
  const { allDoctor } = useDoctorVM();
  const { allHistory } = useHistoryVM();
  const payload = useSelector((state) => state.ipd.patchReqFormData);
  const id = useSelector((state) => state.ipd.existingData?.id);
  const dispatch = useDispatch();
  const [commonStaff, setCommonStaff] = useState("");



  const [showBedForm, setShowBedForm] = useState(false);

  const onClose = () => {
    setShowBedForm(false);
    clearForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (readOnly) {
      // Remove empty fields from the patch payload
      const filteredPayload = Object.fromEntries(
        Object.entries(payload).filter(([, value]) => {
          if (Array.isArray(value)) return value.length > 0;
          if (typeof value === "string") return value.trim() !== "";
          return value !== null && value !== undefined;
        })
      );

      updateIpdData({ id, data: filteredPayload });
      dispatch(resetPatchReqFormData());
      onBack();
      return;
    }

    // For create flow
    addIpd(formData)
      .unwrap()
      .then(() => {
        updateBedStatus({
          id: Number(formData.bed_data),
          data: { status: "occupied" },
        });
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
      <div className="bg-gray-100 min-h-screen p-6 shadow-lg border border-gray-200">
        {/* Back Button */}
        <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
          {/* Back Button */}
          <button
            type="button"
            onClick={() =>{ onBack(); changeStatus();}}
            className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
          >
            <IoMdArrowRoundBack className="text-2xl" />
          </button>

          {/* Title */}
          <h2 className="text-xl md:text-2xl font-bold">{heading}</h2>
        </div>

        {/* Heading */}
        <div className="max-w-8xl mx-auto">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
              {/* Serial No & Date */}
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
                    readOnly={readOnly}
                    className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                  />
                ))}
              </div>

              {/* Bed */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Bed
                </label>
                <div className="flex items-center gap-2">
                  <select
                    name="bed_data"
                    value={formData.bed_data}
                    required={true}
                    onChange={handleChange}
                    disabled={readOnly}
                    className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                  >
                    <option value="">Select a bed</option>
                    {(readOnly ? allBeds : vacantBeds).map((bed) => (
                      <option key={bed.id} value={bed.id}>
                        {bed.name} {bed.bed_number}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setShowBedForm(true)}
                    className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition"
                  >
                    <FiPlus size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => removeBed(formData.bed_data)}
                    className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Refer By/Refer Date */}
              {!readOnly && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  {inputFieldsForReferByReferDate.map((field) => (
                    <InputField
                      key={field.name}
                      label={field.label}
                      required={true}
                      name={field.name}
                      type={field.type}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                    />
                  ))}
                </div>
              )}

              {/* Doctor */}
              <div className="mt-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Doctor
                </label>
                <select
                  name="doctor_data"
                  required={true}
                  value={formData.doctor_data}
                  onChange={handleChange}
                  disabled={readOnly}
                  className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                >
                  <option value="">Select a doctor</option>
                  {allDoctor.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.doctor_name}
                    </option>
                  ))}
                </select>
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
                    readOnly={readOnly}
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
                    disabled={readOnly}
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
                  readOnly={readOnly}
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
                    disabled={readOnly}
                    className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
                  />
                </div>
              </div>
            </div>
            {/* showing all the fields at once in case user want to fill all info in one go */}
            {/* {readOnly && ( */}
            <>
              {/* <Staff commonStaff={commonStaff} setCommonStaff={setCommonStaff}/> */}
              <ChiefComplaintsInput mode="ipd" commonStaff={commonStaff} patchReqFormData={patchReqFormData}/>
              <PastHistoryInput
                mode="ipd"
                complaintOptions={allHistory}
                heading="Past History"
              />
              <GenralExamination commonStaff={commonStaff}  mode="ipd"/>
              <SystematicExamination commonStaff={commonStaff} mode="ipd"/>
              {/* <DailyExamination /> */}
              <DailyTreatment commonStaff={commonStaff} mode="ipd"/>
              <PersonalHo />
              {/* <GivenMedicine /> */}
              {/* <Payments /> */}
              {/* <DischargeNote /> */}
              <ProvisonalDiagnosis mode={"ipd"}/>
            </>
            {/* )} */}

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
