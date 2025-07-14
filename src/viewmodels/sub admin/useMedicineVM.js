import { useSelector, useDispatch } from "react-redux";
import { selectAllMedicine, selectMedicineStatus, fetchMedicine } from "../../models/sub admin/medicineSlice";
import { useEffect } from "react";

function useMedicineVM () {

    const dispatch = useDispatch();
    const allMedicine = useSelector(selectAllMedicine);
    const status = useSelector(selectMedicineStatus);

    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchMedicine());
        }
    }, [dispatch, status])

    return {
        allMedicine
    };
}

export default useMedicineVM;