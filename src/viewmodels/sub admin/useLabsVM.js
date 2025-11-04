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

  return {
    allLabsData,
    loading: status === "loading",
  };
}

export default useLabVM;
