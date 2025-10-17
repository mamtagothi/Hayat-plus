import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchIpd,
  selectIpdStatus,
  createIpd,
  deleteIpd,
  resetFormData,
  existingData,
  updateOrAppendTreatment,
  removeTreatmentItem,
  updateIpd,
  setStatusIdle,
  selectedPatient,
  setcurrentPatient,
} from "../../models/sub admin/ipd slice/ipdSlice";
import { apiDelete } from "../../utils/apiUtils";
import API_ENDPOINTS from "../../api/apiConfig";

function useIpdVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectIpdStatus);
  const currentPatient = useSelector(selectedPatient);
  const patientsData = useSelector((state) => state.ipd.items);
  const [isDischarge, setIsDischarge] = useState(0);

  const existData = useSelector(existingData);

  const patients = patientsData.filter(
    (patient) => patient.is_discharge === isDischarge
  );
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchIpd());
    }
  }, [status, dispatch]);

  const patchReqFormData = useSelector((state) => state.ipd.patchReqFormData);

  const formData = useSelector((state) => state.ipd.formData);

  const updateFormField = (name, value) => {
    dispatch({ type: "ipd/updateFormField", payload: { name, value } });
  };

  const clearFormData = () => {
    dispatch(resetFormData());
  };

  const addIpd = (data) => {
    return dispatch(createIpd(data));
  };

  const removeIpd = (id) => {
    dispatch(deleteIpd(id));
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this IPD entry?"
    );
    if (confirmDelete) {
      removeIpd(id);
    }
  };

  const inputFieldsForNameAgeDataTime = [
    {
      label: "Patient Name",
      name: "patient_name",
      placeholder: "Enter patient's name",
      type: "text",
    },
    {
      label: "Age",
      name: "age",
      placeholder: "Enter patient's age",
      type: "number",
    },
    {
      label: "Admission Date & Time",
      name: "datetime_admission",
      placeholder: "",
      type: "datetime-local",
    },
  ];

  const inputFieldsForReferByReferDate = [
    {
      label: "Referred By",
      name: "referred_by",
      placeholder: "Enter referred person's name",
      type: "text",
    },
    {
      label: "Date of Refer",
      name: "date_of_refer",
      placeholder: "",
      type: "date",
    },
  ];

  const inputFieldsForSr_noDate = [
    {
      label: "Sr. No.",
      name: "sr_no",
      placeholder: "Enter patient serial number",
      type: "text",
    },
    {
      label: "Date",
      name: "date",
      placeholder: "",
      type: "date",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    const numericFields = ["age", "mobile"];

    let finalValue = value;

    // Only convert to number if value is not empty
    if (numericFields.includes(name)) {
      finalValue = value === "" ? "" : Number(value);
    }

    // Special formatting for datetime
    if (name === "datetime_admission") {
      finalValue = value.replace("T", " ") + ":00";
    }

    updateFormField(name, finalValue);
  };

  const addToArray = (item, type) => {
    dispatch({
      type: "ipd/addToPatchArray",
      payload: { field: type, item },
    });
  };

  const removeToArray = (index, type) => {
    dispatch({
      type: "ipd/removeFromPatchArray",
      payload: { field: type, index },
    });
  };

  const setExistingData = (data) => {
    dispatch({ type: "ipd/setExistingData", payload: data });
  };

  const addChiefComplaintEntry = (staff_data, complaintsArray, condition) => {
    const newComplaint = complaintsArray.map((c) => ({
      duration: c.duration,
      status: condition,
      complaints_data: Number(c.complaints_data),
    }));

    dispatch({
      type: "ipd/mergeIntoPatchArray",
      payload: {
        field: "daily_chief_complaints",
        staff_data, // Will be converted to number
        chief_complaints: newComplaint,
      },
    });
  };

  const updateGeneralExamination = (entry) => {
    console.log(entry);

    dispatch({
      type: "ipd/updateExamination",
      payload: { entry, section: "general_examination" },
    });
  };

  const updateSystematicExamination = (entry) => {
    console.log(entry);

    dispatch({
      type: "ipd/updateExamination",
      payload: { entry, section: "systemetic_examination" },
    });
  };

  const updateDailyExamination = (entry) => {
    console.log(entry);

    dispatch({
      type: "ipd/updateExamination",
      payload: { entry, section: "daily_examination" },
    });
  };

  const updateTreatment = (payload) => {
    dispatch(updateOrAppendTreatment(payload));
  };

  const deleteTreatment = (mainIndex, subIndex) => {
    dispatch(removeTreatmentItem({ mainIndex, subIndex }));
  };

  const updateIpdData = (id, data) => {
    dispatch(updateIpd(id, data));
  };

  const changeStatus = () => {
    dispatch(setStatusIdle());
  };

  const setCurrentPatient = (data) => {
    dispatch(setcurrentPatient(data));
  };

  const delteIpdOtherService = async (id, index, serviceName) => {
    const confirm = window.confirm("Are you sure you want to delete this data");
    if (confirm) {
      const res = await apiDelete(
        `${API_ENDPOINTS.DELETEINVESTIGATION}/${id}/${serviceName}/${index}/`
      );
      console.log(res, "checking the res");
      
      if(res.message === `Item at index ${index} deleted` || res.message === 'Item deleted successfully') {
        dispatch({
          type: "ipd/filterOutExistingData",
          payload: { index: index, name: serviceName },
        });
      }
    }
  };

  //? just to display receipt demo

  const demoPatientData = {
    id: 1012,
    patient_name: "Ravi Kumar",
    age: 34,
    gender: "Male",
    date: "2025-08-08",
    mobile_no: "9876543210",
    address: "123, M.G. Road, Lucknow, UP",
    total_amount: 1550,
    payment_mode: "UPI",
    doctor_data: {
      doctor_name: "Dr. Neha Sharma",
    },
    service_id: [
      {
        service_name: "General Consultation",
        service_price: 500,
      },
      {
        service_name: "Blood Test",
        service_price: 350,
      },
      {
        service_name: "X-Ray Chest",
        service_price: 700,
      },
    ],
  };

  return {
    loading: status === "loading",
    patients,
    error: status === "failed",
    addIpd,
    formData,
    updateFormField,
    clearFormData,
    handleDelete,
    inputFieldsForNameAgeDataTime,
    inputFieldsForReferByReferDate,
    inputFieldsForSr_noDate,
    handleChange,
    addToArray,
    patchReqFormData,
    removeToArray,
    existingPastHistorys: existData?.past_historys || [],
    existingChiefComplaint: existData?.daily_chief_complaints || [],
    existingGenralExamination: existData?.general_examination || [],
    existingSystematicExamination: existData?.systemetic_examination || [],
    existingDailyExamination: existData?.daily_examination || [],
    existingProvisonalDiagnosis: existData?.provisional_diagnosis || [],
    existingPersonalHO: existData?.personal_H_O || [],
    setExistingData,
    addChiefComplaintEntry,
    updateGeneralExamination,
    updateSystematicExamination,
    updateDailyExamination,
    updateTreatment,
    deleteTreatment,
    updateIpdData,
    demoPatientData,
    changeStatus,
    currentPatient,
    setCurrentPatient,
    setIsDischarge,
    isDischarge,
    delteIpdOtherService,
  };
}

export default useIpdVM;
