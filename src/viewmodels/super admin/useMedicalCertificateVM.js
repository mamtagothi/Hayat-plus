import { useDispatch, useSelector } from "react-redux";
import {
  fetchMedicalCertificates,
  selectAllMedicalCertificates,
  selectMedicalCertificateStatus,
} from "../../models/super admin/medicalCertificateSlice.js";
import { useEffect } from "react";

function useMedicalCertificateVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectMedicalCertificateStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchMedicalCertificates());
    }
  }, [dispatch, status]);

  const allMedical = useSelector(selectAllMedicalCertificates);

  return {
    allMedical,
    isLoading: status === "loading",
  };
}

export default useMedicalCertificateVM;