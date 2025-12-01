import { useDispatch, useSelector } from "react-redux";
import {
  fetchReferCertificates,
  selectAllReferCertificates,
  selectReferCertificateStatus,
} from "../../models/super admin/referCertificateSlice.js";
import { useEffect } from "react";

function useReferCertificateVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectReferCertificateStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchReferCertificates());
    }
  }, [dispatch, status]);

  const allRefer = useSelector(selectAllReferCertificates);

  return {
    allRefer,
    isLoading: status === "loading",
  };
}

export default useReferCertificateVM;