import {
  inputFieldValue,
  createInvestigation,
  updateInvestigation,
} from "../../models/sub admin/ipd slice/investigationSlice.js";
import { useSelector, useDispatch } from "react-redux";

function useInvestigationVM() {
  const valueOfInputFields = useSelector(inputFieldValue);
  const dispatch = useDispatch();

  const postReq = async (id) => {
    return await dispatch(
      createInvestigation({
        id,
        data: { investigation_chart: [valueOfInputFields] },
      })
    );
  };

  const patchReq = async (id, idx) => {
    return await dispatch(
      updateInvestigation({
        id,
        data: valueOfInputFields,
        idx,
      })
    );
  };

  const resetFieldsOfForm = {
    HB: "",
    CRP: "",
    ESR: "",
    WBC: "",
    SGOT: "",
    SGPT: "",
    urea: "",
    urine: "",
    direct: "",
    platlet: "",
    date_time: new Date().toISOString(),
    creatinine: "",
    bilirubin_total: "",
  };

  return {
    valueOfInputFields,
    postReq,
    resetFieldsOfForm,
    patchReq,
  };
}

export default useInvestigationVM;
