import { useEffect } from "react";
import { selectAllComplaint, selectComplaintStatus, fetchComplaint } from "../../models/sub admin/complaintSlice";
import { useSelector, useDispatch } from "react-redux";


const useComplaintVM = () => {
    
    const dispatch = useDispatch();
    const allComplaints = useSelector(selectAllComplaint);
    const status = useSelector(selectComplaintStatus);

    useEffect(() => {
        if(status === "idle") {
            dispatch(fetchComplaint());
        }
    }, [dispatch, status])
    
    return({
        allComplaints
    })
}

export default useComplaintVM

