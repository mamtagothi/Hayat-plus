import { useDispatch, useSelector } from "react-redux";
import {
  fetchDeathCertificates,
  selectAllDeathCertificates,
  selectDeathCertificateStatus,
} from "../../models/super admin/deathCertificateSlice.js";
import { useEffect } from "react";

function useDeathCertificateVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectDeathCertificateStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDeathCertificates());
    }
  }, [dispatch, status]);

  const allDeath = useSelector(selectAllDeathCertificates);

  return {
    allDeath,
    isLoading: status === "loading",
  };
}

export default useDeathCertificateVM;