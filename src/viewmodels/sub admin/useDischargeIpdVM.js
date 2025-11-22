import { useSelector, useDispatch } from "react-redux";
import {
  fetchDischarge,
  selectOpdStatus,
  selectAllOpd,
  setStatusIdle,
} from "../../models/sub admin/ipd slice/dischargeSlice.js";
import { useEffect } from "react";

function useDischargeIpdVM() {
  const dispatch = useDispatch();

  const status = useSelector(selectOpdStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDischarge());
    }
  }, [status, dispatch]);

  const allDischargeIpdData = useSelector(selectAllOpd);

  const changeStatus = () => {
    dispatch(setStatusIdle());
  };

  const formData = useSelector((state) => state.discharge.formData);

  const updateFormField = (name, value) => {
    dispatch({ type: "discharge/updateFormField", payload: { name, value } });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const numericFields = ["age", "mobile"];

    let finalValue = value;

    // Only convert to number if value is not empty
    if (numericFields.includes(name)) {
      finalValue = value === "" ? "" : Number(value);
    }

    // Special formatting for datetime
    if (name === "datetime_admission") {
      finalValue = value.replace("T", " ") + ":00";
    }

    updateFormField(name, finalValue);
  };

  const addToArray = (item, type) => {
    dispatch({
      type: "discharge/addToPatchArray",
      payload: { field: type, item },
    });
  };

  const patchReqFormData = useSelector(
    (state) => state.discharge.patchReqFormData
  );

  const removeToArray = (index, type) => {
    dispatch({
      type: "discharge/removeFromPatchArray",
      payload: { field: type, index },
    });
  };

  return {
    allDischargeIpdData,
    isLoading: status === "loading",
    changeStatus,
    formData,
    handleChange,
    addToArray,
    patchReqFormData,
    removeToArray,
  };
}

export default useDischargeIpdVM;
