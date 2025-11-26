import { useSelector, useDispatch } from "react-redux";
import {
  fetchDAd,
  selectAllAd,
  selectOpdStatus,
  setStatusIdle,
} from "../../models/sub admin/adSlice.js";
import { useEffect } from "react";

function useAdVM() {
  const dispatch = useDispatch();

  const status = useSelector(selectOpdStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDAd());
    }
  }, [status, dispatch]);

  const allAd = useSelector(selectAllAd);

  const changeStatus = () => {
    dispatch(setStatusIdle());
  };

  return {
    changeStatus,
    allAd,
    isLoading: status === "loading",
  };
}

export default useAdVM;
