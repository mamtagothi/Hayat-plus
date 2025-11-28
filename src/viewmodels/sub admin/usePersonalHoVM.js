import { useSelector, useDispatch } from "react-redux";
import {selectAllPersonalHo, fetchpersonalHo, selectPersonalStatus} from "../../models/sub admin/personalHo.js"
import { useEffect } from "react";

function usePersonalHoVm () {

    const dispatch = useDispatch();

    const status = useSelector(selectPersonalStatus);

    useEffect(() => {
        if(status === "idle") {
            dispatch(fetchpersonalHo());
        }
    }, [status, dispatch])

    const allPersonalHo = useSelector(selectAllPersonalHo);

    return {
        allPersonalHo,
        isLoading: status === "loading"
    };
}

export default usePersonalHoVm;
