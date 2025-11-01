import { useSelector, useDispatch } from "react-redux";
import {
  fetchDiagnosis,
  selectAllDiagnosis,
  selectDiagnosisStatus,
} from "../../models/sub admin/dietSuggestionSlice.js";
import { useEffect } from "react";

function useDietSuggestionVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectDiagnosisStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDiagnosis());
    }
  }, [dispatch, status]);

  const allDietSuggestion = useSelector(selectAllDiagnosis);

  return {
    allDietSuggestion,
    loading: status === "loading",
  };
}

export default useDietSuggestionVM;
