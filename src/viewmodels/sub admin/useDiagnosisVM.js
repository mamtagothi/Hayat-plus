import { useEffect } from "react";
import {
  selectAllDiagnosis,
  selectDiagnosisStatus,
  fetchDiagnosis,
} from "../../models/sub admin/diagnosisSlice.js";
import { useSelector, useDispatch } from "react-redux";

function useDiagnosisVM() {
  const dispatch = useDispatch();

  const status = useSelector(selectDiagnosisStatus);
  const diagnosisList = useSelector(selectAllDiagnosis);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDiagnosis());
    }
  }, [dispatch, status]);


  return {
    diagnosisList,
    isLoading: status === "loading"
  };
}

export default useDiagnosisVM;
