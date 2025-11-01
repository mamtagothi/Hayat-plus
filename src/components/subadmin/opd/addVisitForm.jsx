import AddOpdForm from "./AddOpdForm.jsx";

function AddVisitForm({ setView, patient }) {

  return (
    <>
      <AddOpdForm
        onBack={() => setView("visit")}
        isReadOnly={true}
        patchreq={true}
        patient={patient}
        isDoctor={true}
        visit={true}
        heading="Add Visit"
      />
    </>
  );
}

export default AddVisitForm;
