import API_ENDPOINTS from "../../../api/apiConfig";
import { apiDelete, apiPatch } from "../../../utils/apiUtils";
import createEntitySlice from "../../../utils/createEntitySlice";
import { createGenericThunk } from "../../../utils/thunkFactory";


export const createInvestigation = createGenericThunk('investigation/createInvestigation', async ({id, data}) => {
  const res = await apiPatch(`${API_ENDPOINTS.IPD}/${id}/`, data);
  console.log(res, data, "create investigation res");
  return res.data || [];
}
);

export const updateInvestigation = createGenericThunk('investigation/updateInvestigation', async ({ id, data, idx }) => {
  const res = await apiPatch(`${API_ENDPOINTS.DELETEINVESTIGATION}/${id}/investigation_chart/${idx}/`, data);
  console.log(res, data, "update investigation res");
  return res || [];
}
);

export const deleteInvestigation = createGenericThunk('investigation/deleteInvestigation', async ({id, idx}) => {
  await apiDelete(`${API_ENDPOINTS.DELETEINVESTIGATION}/${id}/investigation_chart/${idx}/`);
  return id;
});


const investigationSlice = createEntitySlice({
  name: 'investigation',
  createThunk: createInvestigation,
  updateThunk: updateInvestigation,
  deleteThunk: deleteInvestigation,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
    patchReqFormData: {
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
        bilirubin_total: ""
    }
  },
  customReducers: {
    handleChange: (state, action) =>  {
        const {name, value} = action.payload;
        state.patchReqFormData[name] = value;
    },
  setEditableData: (state, action) => {
    state.patchReqFormData = action.payload; // replace all fields
  }
  }
});

export const inputFieldValue = state => state.investigation.patchReqFormData;

export default investigationSlice.reducer;
