import { useDispatch, useSelector } from "react-redux";
import {
  selectAllLab,
  selectLabStatus,
  fetchDLab,
} from "../../models/sub admin/labSlice.js";
import { useEffect } from "react";

function useLabVM() {
  const dispatch = useDispatch();

  const status = useSelector(selectLabStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDLab());
    }
  });

  const allLabsData = useSelector(selectAllLab);

  const todaysTotalCollection = (arr) =>
    arr.reduce((sum, l) => sum + Number(l.total_amount || 0), 0);

  return {
    allLabsData,
    loading: status === "loading",
    todaysTotalCollection
  };
}

export default useLabVM;
