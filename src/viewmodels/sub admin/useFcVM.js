import { useSelector, useDispatch } from "react-redux";
import {
  selectAllFc,
  fetchFc,
  selectFcStatus,
  formData,
  createFc,
  updateFc,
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
    return dispatch(createFc(data));
  };

  const updateFcPatient = async (id, data) => {
    console.log(id, data, "id and data to update patient in fc");
    return dispatch(updateFc({ id, data }));
  };

  const setExistingData = (data) => {
    dispatch({ type: "fc/setFcFormFromPatientData", payload: data });
  };

  const clearFormData = () => {
    dispatch({ type: "fc/clearFcForm" });
  };

  const addPastHistroy = (data) => {
    dispatch({ type: "fc/setPastHistoryFromPatientData", payload: data });
  };

  const fcComplaintsPastHistory = useSelector(
    (state) => state.fc.pastHistory.complaints
  );

  const fcPastHistory = useSelector(
    (state) => state.fc.pastHistory.past_history
  );

  const hoPastHistory = useSelector(
    (state) => state.fc.pastHistory.personal_H_O
  );

  return {
    isLoading: status === "loading",
    isError: status === "failed",
    allPatient,
    handleForm,
    initialValue,
    complaints: allComplaints.filter((c) =>
      initialValue.patient_condition.complaints.includes(c.id)
    ),
    pastHistoryComplaint: allHistory.filter((c) =>
      initialValue.patient_condition.past_history.includes(c.id)
    ),
    personalHoComplaint: allPersonalHo.filter((c) =>
      initialValue.patient_condition.personal_H_O.includes(c.id)
    ),
    createFcPatient,
    setExistingData,
    clearFormData,
    addPastHistroy,
    fcComplaintsPastHistory,
    fcPastHistory,
    hoPastHistory,
    updateFcPatient,
  };
}

export default useFcVM;
