import { useDispatch, useSelector } from "react-redux";
import {
  fetchBirthCertificates,
  selectAllBirthCertificates,
  selectBirthCertificateStatus,
} from "../../models/super admin/birthCertificateSlice.js";
import { useEffect } from "react";

function useBirthCertificateVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectBirthCertificateStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBirthCertificates());
    }
  }, [dispatch, status]);

  const allBirth = useSelector(selectAllBirthCertificates);

  return {
    allBirth,
    isLoading: status === "loading",
  };
}

export default useBirthCertificateVM;