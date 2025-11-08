import ExaminationSection from "./examination.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import { useDispatch } from "react-redux";

function SystematicExamination({commonStaff, mode}) {
  const { allStaff } = useStaffVM();
  const { updateSystematicExamination, existingSystematicExamination, currentPatient, delteIpdOtherService, removeToArray } = useIpdVM();
  const dispatch = useDispatch();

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
      mode={mode}
      handleAddClick={(fd) => {
        console.log(fd,  "this is the fd");
        dispatch({type: "ipd/setObjInSystematicandDailyExaminatio", payload: {name: "systemetic_examination", data: fd}})
      }}
      name="systemetic_examination"
      id={currentPatient?.id}
      handleDeleteClick={(id, i, name) => {
        delteIpdOtherService(id,i , name)
      }}
      handleRemoveClick={(i, type) =>  {
        removeToArray(i, type)
      }}
    />
  );
}

export default SystematicExamination;
