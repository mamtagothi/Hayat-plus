import { useOpdViewModel } from "../../../viewmodels/sub admin/useOpdVM.js";
import AddOpdForm from "./AddOpdForm.jsx";

function ViewOpdDetails({ onBack, patient, index }) {
  const patchreq = true;
  const { getComgetComplaintsByIndex } = useOpdViewModel();

  return (
    <>
      <AddOpdForm
        onBack={onBack}
        patient={patient}
        isReadOnly={true}
        isDoctor={true}
        patchreq={patchreq}
        getComgetComplaintsByIndex={getComgetComplaintsByIndex}
        index={index}
        heading="Update OPD"
        showPatientInfo={true}
        reqType={"updateOpd"}
      />
    </>
  );
}

export default ViewOpdDetails;
