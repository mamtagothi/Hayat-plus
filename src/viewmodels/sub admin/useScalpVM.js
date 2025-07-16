import { useSelector, useDispatch } from "react-redux";
import { selectAllScalp, selectScalpStatus, fetchScalp, updateFormField, createScalp, updateScalp } from "../../models/sub admin/scalpSlice";
import { useEffect } from "react";

function useScalpVM () {

    const dispatch = useDispatch();

    const status = useSelector(selectScalpStatus);

    const ScalpData = useSelector(selectAllScalp);

    const allScalpData = ScalpData.filter((data) => data.fees === 0 && data.datetime_discharge === null);

    useEffect(() => {
        if(status === "idle") {
            dispatch(fetchScalp());
        }
    }, [dispatch, status])

    const handleFormChange  = (name, value) => {
        dispatch(updateFormField({name, value}));
    }

    const formData = useSelector((state) => state.scalp.formData)

    const createScalpData = (data) => {
       return dispatch(createScalp(data))
    }

    const updateScalpData = (id, data) => {
        return dispatch(updateScalp({id, data}));
    }

    return {
        allScalpData,
        loading: status === "loading",
        handleFormChange,
        formData,
        createScalpData,
        updateScalpData
    };
}

export default useScalpVM;
