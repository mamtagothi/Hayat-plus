import { useEffect } from "react";
import { useDispatch } from "react-redux";
import AddIpdForm from "../update/AddIpdForm";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function UpdateIpdForm({ patient, onBack }) {
  const dispatch = useDispatch();
  const { setExistingData } = useIpdVM();

  useEffect(() => {
    if (patient) {
      setExistingData(patient);
      const prefillData = {
        sr_no: patient.sr_no || "",
        date: patient.date || "",
        bed_data: patient.bed_data?.id || "",
        doctor_data: patient.doctor_data?.id || "",
        patient_name: patient.patient_name || "",
        age: patient.age || "",
        gender: patient.gender || "",
        address: patient.address || "",
        mobile: patient.mobile || "",
        datetime_admission: patient.datetime_admission || "",
        referred_by: patient.referred_by || "",
        date_of_refer: patient.date_of_refer || "",
      };

      // Dispatch all fields into formData
      for (const [key, value] of Object.entries(prefillData)) {
        dispatch({ type: "ipd/updateFormField", payload: { name: key, value } });
      }
    }
  }, [patient, dispatch]);

  return (<>
    <AddIpdForm onBack={onBack} readOnly={true} heading="Update IPD"/>
  </>)
}

export default UpdateIpdForm;
