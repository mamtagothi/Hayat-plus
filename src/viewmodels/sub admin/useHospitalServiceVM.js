import { useSelector, useDispatch } from "react-redux";
import {
  selectAllHospitalService,
  fetchHospitalService,
  selectHospitalServiceStatus,
} from "../../models/sub admin/ipd slice/hospitalServiceSlice.js";
import { useEffect } from "react";

const useHospitalServiceVM = () => {
  const dispatch = useDispatch();
  const hospital_services = useSelector(selectAllHospitalService);
  const status = useSelector(selectHospitalServiceStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchHospitalService());
    }
  }, [status, dispatch]);

  return {
    hospital_services,
    isLoading: status === "loading",
  };
};

export default useHospitalServiceVM;
