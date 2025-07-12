import ExaminationSection from "./examination.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function DailyExamination() {
  const { allStaff } = useStaffVM();
  const { updateDailyExamination, existingDailyExamination } = useIpdVM();
  const dailyFields = [
    { name: "WBC", label: "WBC", placeholder: "WBC" },
    { name: "platlet", label: "Platelet", placeholder: "Platelet" },
    { name: "CRP", label: "CRP", placeholder: "CRP" },
    { name: "ESR", label: "ESR", placeholder: "ESR" },
    { name: "HB", label: "HB", placeholder: "HB" },
    { name: "CGOT", label: "CGOT", placeholder: "CGOT" },
    { name: "SGPT", label: "SGPT", placeholder: "SGPT" },
  ];

  return (
    <ExaminationSection
      title="Daily Examination"
      allStaff={allStaff}
      fields={dailyFields}
      updateFunction={updateDailyExamination}
      existingData={existingDailyExamination}
    />
  );
}

export default DailyExamination
