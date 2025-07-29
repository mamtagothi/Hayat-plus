import AddFcForm from "./addFcForm.jsx";
import useFcVM from "../../../viewmodels/sub admin/useFcVM.js";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function UpdateFcForm({ onBack, patientData }) {

  const { setExistingData, addPastHistroy } = useFcVM();

  const id = useSelector((state) => state.fc.fcForm.id);

  const  opinion = useSelector((state) => state.fc.fcForm.Opinion);

  const patientCondition = useSelector((state) => state.fc.fcForm.patient_condition);

  const pastHistory = useSelector((state) => state.fc.pastHistory);  

  useEffect(() => {
    //? set Existing data
    if (patientData) {
      setExistingData(patientData);
    }

    //? set data to show past history
    addPastHistroy(patientData);
  }, [patientData]);

  return (
    <>
      <AddFcForm
        onBack={onBack}
        patientData={patientData}
        readOnly={true}
        id={id}
        opinion={opinion}
        patientCondition={patientCondition}
        pastHistory={pastHistory}
      />
    </>
  );
}

export default UpdateFcForm;
