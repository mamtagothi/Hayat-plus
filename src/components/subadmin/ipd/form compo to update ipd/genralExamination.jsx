import ExaminationSection from "./examination.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import { useDispatch } from "react-redux";

function GeneralExamination({ commonStaff, mode }) {
  const { allStaff } = useStaffVM();
  const {
    updateGeneralExamination,
    existingGenralExamination,
    delteIpdOtherService,
    currentPatient,
    removeToArray,
  } = useIpdVM();
  const dispatch = useDispatch();

  const generalFields = [
    { name: "BP", label: "Blood Pressure", placeholder: "BP" },
    { name: "pulse", label: "PR", placeholder: "PR" },
    { name: "SPO2", label: "SPO2", placeholder: "SPO2" },
    { name: "sugar", label: "Sugar", placeholder: "Sugar" },
    { name: "temperature", label: "Temperature", placeholder: "Temperature" },
    { name: "RR", label: "RR", placeholder: "RR" },
  ];

  const generalFieldsForDailyRound = [
    { name: "BP", label: "Blood Pressure", placeholder: "BP" },
    { name: "PR", label: "PR", placeholder: "PR" },
    { name: "SPO2", label: "SPO2", placeholder: "SPO2" },
  ];

  return (
    <ExaminationSection
      title={`${
        mode === "daily_round" ? "Daily Examination" : "General Examination"
      }`}
      allStaff={allStaff}
      fields={
        mode === "daily_round" ? generalFieldsForDailyRound : generalFields
      }
      updateFunction={updateGeneralExamination}
      existingData={existingGenralExamination}
      commonStaff={commonStaff}
      mode={mode}
      name="general_examination"
      id={currentPatient?.id}
      handleAddClick={(fd) => {
        dispatch({
          type: "ipd/setObjInSystematicandDailyExaminatio",
          payload: { name: "general_examination", data: fd },
        });
      }}
      handleDeleteClick={(id, i, name) => {
        delteIpdOtherService(id, i, name);
      }}
      handleRemoveClick={(index, type) => {
        removeToArray(index, type);
      }}
    />
  );
}

export default GeneralExamination;
