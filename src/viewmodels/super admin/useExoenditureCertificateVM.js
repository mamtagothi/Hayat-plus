import { useDispatch, useSelector } from "react-redux";
import {
  fetchExpenditureCertificates,
  selectAllExpenditureCertificates,
  selectExpenditureCertificateStatus,
} from "../../models/super admin/expenditureCertificateSlice.js";
import { useEffect } from "react";

function useExpenditureCertificateVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectExpenditureCertificateStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchExpenditureCertificates());
    }
  }, [dispatch, status]);

  const allExpenditure = useSelector(selectAllExpenditureCertificates);

  return {
    allExpenditure,
    isLoading: status === "loading",
  };
}

export default useExpenditureCertificateVM;