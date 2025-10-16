import { useDispatch, useSelector } from "react-redux";
import {
  selectAlldoctorSpecialization,
  selectdoctorSpecializationStatus,
  fetchDdoctorSpecialization,
} from "../../models/super admin/specializationSlice.js";
import { useEffect } from "react";

const useDoctorSpecializationVM = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectdoctorSpecializationStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDdoctorSpecialization());
    }
  }, [status, dispatch]);

  const allSpecialization = useSelector(selectAlldoctorSpecialization);

  return {
    allSpecialization,
    loading: status === "loading",
  };
};

export default useDoctorSpecializationVM;
