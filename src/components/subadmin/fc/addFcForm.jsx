import React from "react";
import InputField from "../../../components/subadmin/input.jsx";
import { FaChevronDown } from "react-icons/fa";
import useFcVM from "../../../viewmodels/sub admin/useFcVM.js";
import { IoMdArrowRoundBack } from "react-icons/io";
import ChiefComplaintsInput from "../ipd/form compo to update ipd/dailyChiefComplaint.jsx";
import { useDispatch, useSelector } from "react-redux";
import PastHistoryInput from "../ipd/form compo to update ipd/pastHistoryForm.jsx";
import useHistoryVM from "../../../viewmodels/sub admin/useHIstoryVM.js";
import usePersonalHoVm from "../../../viewmodels/sub admin/usePersonalHoVM.js";
import PatientConditionForm from "./examination.jsx";
import { setFcForm } from "../../../models/sub admin/fcSlice.js";

const AddFcForm = ({
  onBack,
  readOnly,
  id,
  opinion,
  patientCondition,
  pastHistory,
}) => {
  const dispatch = useDispatch();
  const {
    handleForm,
    initialValue,
    pastHistoryComplaint,
    personalHoComplaint,
    createFcPatient,
    fcComplaintsPastHistory,
    fcPastHistory,
    hoPastHistory,
    updateFcPatient,
  } = useFcVM();
  const { allHistory } = useHistoryVM();
  const { allPersonalHo } = usePersonalHoVm();

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (readOnly) {
      try {
        // Convert array of objects to array of IDs, and remove empty ones
        const toIdArray = (arr) =>
          Array.isArray(arr) && arr.length > 0
            ? arr.map((item) => item.id)
            : [];

        const { complaints, past_history, personal_H_O, ...otherVitals } =
          patientCondition;

        const complaintsIds = toIdArray(pastHistory.complaints);
        const pastHistoryIds = toIdArray(pastHistory.past_history);
        const personalHOIds = toIdArray(pastHistory.personal_H_O);

        //? combine previous compaints and newly added so that old one was not replaced by new one
        complaints.map((n) => complaintsIds.push(n));
        past_history.map((n) => pastHistoryIds.push(n));
        personal_H_O.map((n) => personalHOIds.push(n));

        const filteredPatientCondition = {
          ...otherVitals,
          ...(complaintsIds.length > 0 && { complaints: complaintsIds }),
          ...(pastHistoryIds.length > 0 && { past_history: pastHistoryIds }),
          ...(personalHOIds.length > 0 && { personal_H_O: personalHOIds }),
        };

        const payload = {
          patient_condition: filteredPatientCondition,
          Opinion: opinion,
        };

        const result = await updateFcPatient(id, payload);

        if (result.meta.requestStatus === "fulfilled") {
          onBack();
        }
      } catch (error) {
        console.error("update error:", error);
      }
      return;
    }

    try {
      await createFcPatient(initialValue);
      onBack();
    } catch (err) {
      console.error("Submission error:", err);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6 shadow-lg border border-gray-200">
      {/* Back Button */}
      <button
        type="button"
        onClick={() => onBack()}
        className="px-3 py-1.5 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
      >
        <IoMdArrowRoundBack className="text-2xl" />
      </button>
      <div className="max-w-8xl mx-auto">
        {/* Heading */}
        <div className="flex justify-between items-center mb-6 mt-4">
          <h2 className="text-2xl font-bold text-blue-700">
            Patient Information
          </h2>
        </div>

        {/* Form Fields */}
        <form className="space-y-6" onSubmit={handleSubmitForm}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 text-sm">
            <InputField
              label="Referrer"
              name="referrer"
              value={initialValue.referrer}
              onChange={handleForm}
              placeholder="Doctor/Hospital"
              required
              readOnly={readOnly}
              className="rounded-lg text-sm"
            />

            <InputField
              label="Patient"
              name="patient_name"
              value={initialValue.patient_name}
              onChange={handleForm}
              placeholder="Name"
              required
              readOnly={readOnly}
              className="rounded-lg text-sm"
            />

            <InputField
              label="Date"
              type="date"
              name="date"
              value={initialValue.date}
              onChange={handleForm}
              required
              readOnly={readOnly}
              className="rounded-lg text-sm"
            />

            <InputField
              label="Age"
              name="age"
              type="number"
              inputMode="numeric"
              value={initialValue.age || ""}
              onChange={handleForm}
              placeholder="Age"
              required
              readOnly={readOnly}
              className="rounded-lg text-sm"
            />

            {/* Gender dropdown */}
            <div>
              <label className="block text-gray-600 mb-1 text-sm font-medium">
                Gender
              </label>
              <div className="relative">
                <select
                  name="gender"
                  value={initialValue.gender}
                  onChange={handleForm}
                  className="w-full border border-gray-300 bg-white rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm text-blue-500 appearance-none"
                  required
                  disabled={readOnly}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                <FaChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none text-xs" />
              </div>
            </div>

            <InputField
              label="Address"
              name="address"
              value={initialValue.address}
              onChange={handleForm}
              placeholder="Address"
              required
              readOnly={readOnly}
              className="rounded-lg text-sm"
            />

            <InputField
              label="Mobile No."
              name="mobile_no"
              type="tel"
              required={true}
              maxLength={10}
              value={initialValue.mobile_no || ""}
              onChange={handleForm}
              placeholder="Mobile"
              readOnly={readOnly}
              className="rounded-lg text-sm"
            />
          </div>

          <ChiefComplaintsInput
            mode="fc"
            onAddComplaintToFc={(id) =>
              dispatch({
                type: "fc/addComplaintToFc",
                payload: { id, name: "complaints" },
              })
            }
            fcComplaintsPastHistory={fcComplaintsPastHistory}
          />
          <PastHistoryInput
            mode="fc"
            onAddPastHistoryToFc={(id) => {
              dispatch({
                type: "fc/addComplaintToFc",
                payload: { id, name: "past_history" },
              });
            }}
            currentComplaints={pastHistoryComplaint}
            complaintOptions={allHistory}
            heading="Past History"
            removeComplaint="past_history"
            PastHistory={fcPastHistory}
          />
          <PastHistoryInput
            mode="fc"
            onAddPastHistoryToFc={(id) => {
              dispatch({
                type: "fc/addComplaintToFc",
                payload: { id, name: "personal_H_O" },
              });
            }}
            currentComplaints={personalHoComplaint}
            complaintOptions={allPersonalHo}
            heading="Personal H/O"
            removeComplaint="personal_H_O"
            PastHistory={hoPastHistory}
          />
          <PatientConditionForm />
          <h3 className="font-semibold mb-1">Opinion</h3>
          <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-200">
            <textarea
              name="Opinion"
              value={useSelector((state) => state.fc.fcForm.Opinion)}
              onChange={(e) =>
                dispatch(
                  setFcForm({
                    name: "Opinion",
                    value: e.target.value,
                  })
                )
              }
              placeholder="Enter your opinion here..."
              rows={4}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 transition resize-none"
            />
          </div>

          <div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium shadow"
            >
              {readOnly ? "Update FC" : "Add FC"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFcForm;
