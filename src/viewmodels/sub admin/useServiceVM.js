import { useSelector, useDispatch } from "react-redux";
import {
  fetchDService,
  selectAllOpd,
  selectOpdStatus,
  setStatusIdle,
} from "../../models/sub admin/serviceSlice.js";
import { useEffect } from "react";

function useServiceVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectOpdStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDService());
    }
  }, [dispatch, status]);

  const allServices = useSelector(selectAllOpd);

  const changeStatus = () => {
    dispatch(setStatusIdle());
  };

  return {
    allServices,
    changeStatus,
    isLoading: status === "loading",
  };
}

export default useServiceVM;
