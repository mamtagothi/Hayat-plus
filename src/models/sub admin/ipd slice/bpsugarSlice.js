import API_ENDPOINTS from "../../../api/apiConfig";
import { apiDelete, apiPatch } from "../../../utils/apiUtils";
import createEntitySlice from "../../../utils/createEntitySlice";
import { createGenericThunk } from "../../../utils/thunkFactory";

export const createBpSugar = createGenericThunk(
  "bpsugar/createBpSugar",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.IPD}/${id}/`, data);
    console.log(res, data, "create bpsugar res");
    return res.data || [];
  }
);

export const updateBpSugar = createGenericThunk(
  "bpsugar/updateBpSugar",
  async ({ id, data, idx }) => {
    const res = await apiPatch(
      `${API_ENDPOINTS.DELETEINVESTIGATION}/${id}/bp_sugar_chart/${idx}/`,
      data
    );
    console.log(res, data, "update bpsugar res");
    return res || [];
  }
);

export const deleteBpSugar = createGenericThunk(
  "bpsugar/deleteBpSugar",
  async ({ id, idx }) => {
    await apiDelete(
      `${API_ENDPOINTS.DELETEINVESTIGATION}/${id}/bp_sugar_chart/${idx}/`
    );
    return id;
  }
);

const bpsugarSlice = createEntitySlice({
  name: "bpsugar",
  createThunk: createBpSugar,
  updateThunk: updateBpSugar,
  deleteThunk: deleteBpSugar,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
    patchReqFormData: {
      BP: "",
      PR: "",
      SPO2: "",
      Other: "",
      Sugar: "",
      date_time: "",
    },
  },
  customReducers: {
    handleChange: (state, action) => {
      const { name, value } = action.payload;
      state.patchReqFormData[name] = value;
    },
    setEditableData: (state, action) => {
      state.patchReqFormData = action.payload; // replace all fields
    },
  },
});

export const inputFieldValue = (state) => state.bpsugar.patchReqFormData;

export default bpsugarSlice.reducer;
