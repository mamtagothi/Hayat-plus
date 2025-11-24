import { useSelector, useDispatch } from "react-redux";
import {
  selectAllStaffTransaction,
  selectStaffTransactionStatus,
  fetchDStaffTransaction,
  setStatusIdle,
} from "../../models/sub admin/staffTransactionSlice.js";
import { useEffect } from "react";

const useStaffTransactionVM = () => {
  const dispatch = useDispatch();

  const status = useSelector(selectStaffTransactionStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDStaffTransaction());
    }
  }, [dispatch, status]);

  const allTransaction = useSelector(selectAllStaffTransaction);

  const changeStatus = () => {
    dispatch(setStatusIdle());
  };

  return {
    allTransaction,
    changeStatus,
    isLoading: status === "loading",
  };
};

export default useStaffTransactionVM;
