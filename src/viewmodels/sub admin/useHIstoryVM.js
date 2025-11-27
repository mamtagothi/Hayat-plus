import { useSelector, useDispatch } from "react-redux";
import {
  selectAllHistory,
  selectHistoryStatus,
  fetchHistory,
} from "../../models/sub admin/pastHistorySlice";
import { useEffect } from "react";

function useHistoryVM() {
  const dispatch = useDispatch();
  const allHistory = useSelector(selectAllHistory);
  const status = useSelector(selectHistoryStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchHistory());
    }
  }, [dispatch, status]);
  return {
    allHistory,
    isLoading: status === "loading",
  };
}

export default useHistoryVM;
