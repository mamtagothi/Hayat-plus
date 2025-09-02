import { useSelector, useDispatch } from "react-redux";
import { selectAllDoctor, selectDoctorStatus, fetchDoctor } from "../../models/sub admin/doctorSlice";
import { useEffect } from "react";

function useDoctorVM () {

    const dispatch = useDispatch();

    const status = useSelector(selectDoctorStatus);

    useEffect(() => {
        if(status === "idle") {
            dispatch(fetchDoctor());
        }
    }, [status, dispatch])

    const allDoctor = useSelector(selectAllDoctor);

    return {
        allDoctor,
        isLoading: status === "loading"
    };
}

export default useDoctorVM;