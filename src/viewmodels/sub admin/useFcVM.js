import { useSelector, useDispatch } from "react-redux";
import {
  selectAllFc,
  fetchFc,
  selectFcStatus,
  formData,
  createFc
} from "../../models/sub admin/fcSlice.js";
import { useEffect } from "react";
import useComplaintVM from "./useComplaintVM.js";
import useHistoryVM from "./useHIstoryVM.js";
import usePersonalHoVm from "./usePersonalHoVM.js";

function useFcVM() {
  const dispatch = useDispatch();
  const { allComplaints } = useComplaintVM();
  const { allHistory } = useHistoryVM();
  const { allPersonalHo } = usePersonalHoVm();

  const status = useSelector(selectFcStatus);

  const allPatient = useSelector(selectAllFc);

  const handleForm = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "age" || name === "mobile_no" ? Number(value) : value;

    dispatch({ type: "fc/setFcForm", payload: { name, value: updatedValue } });
  };

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchFc());
    }
  }, [dispatch, status]);

  const initialValue = useSelector(formData);

  const createFcPatient = async (data) => {
    console.log("getting the data", data);
    return dispatch(createFc(data));
  }

  return {
    isLoading: status === "loading",
    isError: status === "failed",
    allPatient,
    handleForm,
    initialValue,
    complaints: allComplaints.filter((c) => initialValue.patient_condition.complaints.includes(c.id)),
    pastHistoryComplaint: allHistory.filter((c) => initialValue.patient_condition.past_history.includes(c.id)),
    personalHoComplaint: allPersonalHo.filter((c) => initialValue.patient_condition.personal_H_O.includes(c.id)),
    createFcPatient
  };
}

export default useFcVM;
