import API_ENDPOINTS from "../../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../../utils/apiUtils";
import createEntitySlice from "../../../utils/createEntitySlice";
import { createGenericThunk } from "../../../utils/thunkFactory";

export const fetchDischarge = createGenericThunk(
  "discharge/fetchAllOpd",
  async () => {
    let results = [];
    let url = API_ENDPOINTS.DISCHARGE_IPD;

    while (url) {
      const res = await apiGet(url);
      results = [...results, ...res.data];
      url = res.next; // keep looping until no next page
    }

    return results;
  }
);

export const createDischarge = createGenericThunk(
  "discharge/createOpd",
  async (data) => {
    const res = await apiPost(API_ENDPOINTS.DISCHARGE_IPD, data);
    console.log(res, data, "create discharge res");
    return res.data || [];
  }
);

export const updateDischarge = createGenericThunk(
  "discharge/updateOpd",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.DISCHARGE_IPD}${id}/`, data);
    console.log(res, data, "update discharge res");
    return res.data || [];
  }
);

export const deleteDischarge = createGenericThunk(
  "discharge/deleteOpd",
  async (id) => {
    await apiDelete(`${API_ENDPOINTS.DISCHARGE_IPD}${id}/`);
    return id;
  }
);

const dischargeSlice = createEntitySlice({
  name: "discharge",
  fetchThunk: fetchDischarge,
  createThunk: createDischarge,
  updateThunk: updateDischarge,
  deleteThunk: deleteDischarge,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
    formData: {
      sr_no: "",
      date: "",
      bed_data: "",
      doctor_data: "",
      patient_name: "",
      age: "",
      gender: "",
      address: "",
      mobile: "",
      datetime_admission: "",
      referred_by: "",
      date_of_refer: "",
    },
    patchReqFormData: {
      diagnosis: [],
    },
  },
  customReducers: {
    setStatusIdle: (state) => {
      state.status = "idle";
    },
    updateFormField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
    addToPatchArray: (state, action) => {
      const { field, item } = action.payload;
      if (!Array.isArray(state.patchReqFormData[field])) {
        state.patchReqFormData[field] = [];
      }
      state.patchReqFormData[field].push(item);
    },
    removeFromPatchArray: (state, action) => {
      const { field, index } = action.payload;
      if (Array.isArray(state.patchReqFormData[field])) {
        state.patchReqFormData[field].splice(index, 1);
      }
    },
    clearDischargeState: (state) => {
      state.formData = {
        sr_no: "",
        date: "",
        bed_data: "",
        doctor_data: "",
        patient_name: "",
        age: "",
        gender: "",
        address: "",
        mobile: "",
        datetime_admission: "",
        referred_by: "",
        date_of_refer: "",
      };

      state.patchReqFormData = {
        diagnosis: [],
      };
    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  setStatusIdle,
  clearDischargeState,
} = dischargeSlice.actions;

// Export selectors
export const selectAllOpd = (state) => state.discharge.items;
export const selectOpdStatus = (state) => state.discharge.status;
export const selectOpdError = (state) => state.discharge.error;

export default dischargeSlice.reducer;
