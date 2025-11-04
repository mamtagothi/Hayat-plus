import AddOpdForm from "./AddOpdForm.jsx";

function AddVisitForm({ setView, patient, setVisits }) {

  return (
    <>
      <AddOpdForm
        onBack={() => setView("visit")}
        isReadOnly={true}
        patchreq={true}
        isDoctor={true}
        visit={true}
        heading="Add Visit"
        patient={patient}
        setVisits={setVisits}
      />
    </>
  );
}

export default AddVisitForm;
