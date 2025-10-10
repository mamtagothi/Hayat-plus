import {
  inputFieldValue,
  createBpSugar,
  updateBpSugar,
} from "../../models/sub admin/ipd slice/bpsugarSlice.js";
import { useSelector, useDispatch } from "react-redux";

function useInvestigationVM() {
  const valueOfInputFields = useSelector(inputFieldValue);
  const dispatch = useDispatch();

  const postReq = async (id) => {
    return await dispatch(
      createBpSugar ({
        id,
        data: { bp_sugar_chart: [valueOfInputFields] },
      })
    );
  };

  const patchReq = async (id, idx) => {
    return await dispatch(
      updateBpSugar({
        id,
        data: valueOfInputFields,
        idx,
      })
    );
  };

  const resetFieldsOfForm = {
      BP: "",
      PR: "",
      SPO2: "",
      Other: "",
      Sugar: "",
      date_time: ""
  };

  return {
    valueOfInputFields,
    postReq,
    resetFieldsOfForm,
    patchReq,
  };
}

export default useInvestigationVM;
