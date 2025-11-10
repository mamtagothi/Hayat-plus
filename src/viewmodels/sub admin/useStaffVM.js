import { useDispatch, useSelector } from "react-redux";
import {
  selectAllStaff,
  fetchStaff,
  selectStaffStatus,
  setStatusIdle,
} from "../../models/sub admin/staffSlice";
import { useEffect } from "react";
import API_ENDPOINTS from "../../api/apiConfig";

function useStaffVM() {
  const dispatch = useDispatch();
  const allStaff = useSelector(selectAllStaff);
  const status = useSelector(selectStaffStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchStaff());
    }
  }, [dispatch, status]);

  const changeStatus = () => {
    dispatch(setStatusIdle());
  };

  const deleteStaffSalaryDetails = async (id, idx) => {
    const res = await fetch(
      `${API_ENDPOINTS.UPDATE_sTAFF_SALARY}${id}/salary_detail/${idx}/`,
      {
        method: "DELETE",
      }
    );
    const result = await res.json();

    console.log(result);

    return result;
  };

  return {
    allStaff,
    changeStatus,
    isLoading: status === "loading",
    deleteStaffSalaryDetails,
  };
}

export default useStaffVM;
