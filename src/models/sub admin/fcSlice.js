import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchFc = createGenericThunk("fc/fetchFc", async () => {
  const data = await apiGet(API_ENDPOINTS.FC);
  return data.data || [];
});

export const createFc = createGenericThunk("fc/createFc", async (data) => {
  const res = await apiPost(API_ENDPOINTS.FC, data);
  console.log(res, data, "create fc res");
  return res.data || [];
});

export const updateFc = createGenericThunk(
  "fc/updateFc",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.FC}/${id}/`, data);
    console.log(res, data, "update fc res");
    return res.data || [];
  }
);

export const deleteFc = createGenericThunk("fc/deleteFc", async (id) => {
  await apiDelete(`${API_ENDPOINTS.FC}/${id}/`);
  return id;
});

const fcSlice = createEntitySlice({
  name: "fc",
  fetchThunk: fetchFc,
  createThunk: createFc,
  updateThunk: updateFc,
  deleteThunk: deleteFc,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
    fcForm: {
      referrer: "",
      patient_name: "",
      date: "",
      age: null,
      gender: "",
      address: "",
      mobile_no: "",
      patient_condition: {
        complaints: [],
        past_history: [],
        personal_H_O: [],
        blood_pressure: "",
        pulse: "",
        blood_sugar: "",
        ECG: "",
        temperature: "",
        poller: false,
        icterus: false,
        LAP: false,
        edema_feet: false,
        clubbing: false,
        cyanosis: false,
      },
      Opinion: "",
    },
  },
  customReducers: {
    setFcForm: (state, action) => {
      const { name, value } = action.payload;

      state.fcForm[name] = value;
    },
    clearFcForm: (state) => {
      state.fcForm = {
        referrer: "",
        patient_name: "",
        date: "",
        age: null,
        gender: "",
        address: "",
        mobile_no: "",
        patient_condition: {
          complaints: [],
          past_history: [],
          personal_H_O: [],
          blood_pressure: "",
          pulse: "",
          blood_sugar: "",
          ECG: "",
          temperature: "",
          poller: false,
          icterus: false,
          LAP: false,
          edema_feet: false,
          clubbing: false,
          cyanosis: false,
        },
        Opinion: "",
      };
    },

    addComplaintToFc: (state, action) => {
      const {id, name} = action.payload;
      if (!state.fcForm.patient_condition[name].includes(id)) {
        state.fcForm.patient_condition[name].push(id);
      }
    },
    removeComplaintFromFc: (state, action) => {
      const {id, name} = action.payload;
      state.fcForm.patient_condition[name] =
        state.fcForm.patient_condition[name].filter((c) => c !== id);
    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  setFcForm,
  clearFcForm,
} = fcSlice.actions;

// Export selectors
export const selectAllFc = (state) => state.fc.items;
export const selectFcStatus = (state) => state.fc.status;
export const selectFcError = (state) => state.fc.error;
export const formData = (state) => state.fc.fcForm;

export default fcSlice.reducer;
