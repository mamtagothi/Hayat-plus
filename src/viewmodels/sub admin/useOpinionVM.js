import { useDispatch, useSelector } from "react-redux";
import { fetchDOpinion, selectAllOpinion, selectOpinionStatus } from "../../models/sub admin/opinionSlice.js";
import { useEffect } from "react";

function useOpinionVM () {

    const dispatch = useDispatch();

    const status = useSelector(selectOpinionStatus);

    useEffect(() => {
        if(status === "idle") {
            dispatch(fetchDOpinion())
        }
    }, [dispatch, status])

    const allOpinion = useSelector(selectAllOpinion);


    return {
        allOpinion,
        loading: status === "loading"
    };
}

export default useOpinionVM;