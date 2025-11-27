import { useEffect } from "react";
import { selectAllComplaint, selectComplaintStatus, fetchComplaint, createComplaint } from "../../models/sub admin/complaintSlice";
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

    const createNewComplaint = async (data) => {
        return dispatch(createComplaint(data));
    }
    
    return({
        allComplaints,
        createNewComplaint,
        isLoading: status === "loading"
    })
}

export default useComplaintVM

