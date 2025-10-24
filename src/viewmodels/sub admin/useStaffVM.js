import { useDispatch, useSelector } from "react-redux";
import { selectAllStaff, fetchStaff, selectStaffStatus, setStatusIdle } from "../../models/sub admin/staffSlice";
import { useEffect } from "react";

function useStaffVM () {

    const dispatch = useDispatch();
    const allStaff = useSelector(selectAllStaff);
    const status = useSelector(selectStaffStatus)

    useEffect(() => {
        if(status === "idle") {
            dispatch(fetchStaff()); 
        }
    }, [dispatch, status])

      const changeStatus = () => {
        dispatch(setStatusIdle());
      };

    return {
        allStaff,
        changeStatus,
        isLoading: status === "loading"
    };
}

export default useStaffVM;