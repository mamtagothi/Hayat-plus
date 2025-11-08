import AddOpdForm from "./AddOpdForm.jsx";

function AddVisitForm({ setView, patient, setVisits, visitData = null, showPreviousData, showPatientInfo, reqtype}) {

  return (
    <>
      <AddOpdForm
        onBack={() => setView("visit")}
        isReadOnly={true}
        patchreq={true}
        isDoctor={true}
        visit={showPreviousData}
        heading="Add Visit"
        patient={patient}
        setVisits={setVisits}
        visitEditData={visitData}
        showPatientInfo={showPatientInfo}
        reqType={reqtype}
      />
    </>
  );
}

export default AddVisitForm;
