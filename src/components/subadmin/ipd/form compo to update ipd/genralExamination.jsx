import ExaminationSection from "./examination.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function GeneralExamination() {
  const { allStaff } = useStaffVM();
  const { updateGeneralExamination, existingGenralExamination } = useIpdVM();

  const generalFields = [
    { name: "BP", label: "Blood Pressure", placeholder: "BP" },
    { name: "pulse", label: "PR", placeholder: "PR" },
    { name: "SPO2", label: "SPO2", placeholder: "SPO2" },
    { name: "sugar", label: "Sugar", placeholder: "Sugar" },
    { name: "temperature", label: "Temperature", placeholder: "Temperature" },
    { name: "RR", label: "RR", placeholder: "RR" },
  ];

  return (
    <ExaminationSection
      title="General Examination"
      allStaff={allStaff}
      fields={generalFields}
      updateFunction={updateGeneralExamination}
      existingData={existingGenralExamination}
    />
  );
}

export default GeneralExamination;
