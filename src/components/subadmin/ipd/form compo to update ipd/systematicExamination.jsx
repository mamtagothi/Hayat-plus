import ExaminationSection from "./examination.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function SystematicExamination({commonStaff}) {
  const { allStaff } = useStaffVM();
  const { updateSystematicExamination, existingSystematicExamination } = useIpdVM();

  const systematicFields = [
    { name: "PA", label: "PA", placeholder: "PA" },
    { name: "RS", label: "RS", placeholder: "RS" },
    { name: "CNS", label: "CNS", placeholder: "CNS" },
    { name: "CVS", label: "CVS", placeholder: "CVS" },
  ];

  return (
    <ExaminationSection
      title="Systematic Examination"
      allStaff={allStaff}
      fields={systematicFields}
      updateFunction={updateSystematicExamination}
      existingData={existingSystematicExamination}
      commonStaff={commonStaff}
    />
  );
}

export default SystematicExamination