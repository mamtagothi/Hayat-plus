import { useSelector, useDispatch } from "react-redux";
import { selectAllScalp, selectScalpStatus, fetchScalp, updateFormField, createScalp } from "../../models/sub admin/scalpSlice";
import { useEffect } from "react";

function useScalpVM () {

    const dispatch = useDispatch();

    const status = useSelector(selectScalpStatus);

    const allScalpData = useSelector(selectAllScalp);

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

    return {
        allScalpData,
        loading: status === "loading",
        handleFormChange,
        formData,
        createScalpData
    };
}

export default useScalpVM;
