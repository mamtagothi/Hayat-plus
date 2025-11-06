import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchFc = createGenericThunk("fc/fetchFc", async () => {
  let results = [];
  let url = API_ENDPOINTS.FC;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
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
    pastHistory: {
      complaints: [],
      past_history: [],
      personal_H_O: [],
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
      const { id, name } = action.payload;
      if (!state.fcForm.patient_condition[name].includes(id)) {
        state.fcForm.patient_condition[name].push(id);
      }
    },
    removeComplaintFromFc: (state, action) => {
      const { id, name } = action.payload;
      state.fcForm.patient_condition[name] = state.fcForm.patient_condition[
        name
      ].filter((c) => c !== id);
    },
    setFcFormFromPatientData: (state, action) => {
      const data = action.payload;

      // Top-level fields
      state.fcForm.id = data.id || "";
      state.fcForm.referrer = data.referrer || "";
      state.fcForm.patient_name = data.patient_name || "";
      state.fcForm.date = data.date || "";
      state.fcForm.age = data.age || null;
      state.fcForm.gender = data.gender || "";
      state.fcForm.address = data.address || "";
      state.fcForm.mobile_no = data.mobile_no || "";
      state.fcForm.Opinion = data.Opinion || "";

      // Nested fields (excluding arrays)
      const cond = data.patient_condition || {};
      state.fcForm.patient_condition.blood_pressure = cond.blood_pressure || "";
      state.fcForm.patient_condition.pulse = cond.pulse || "";
      state.fcForm.patient_condition.blood_sugar = cond.blood_sugar || "";
      state.fcForm.patient_condition.ECG = cond.ECG || "";
      state.fcForm.patient_condition.temperature = cond.temperature || "";
      state.fcForm.patient_condition.poller = cond.poller || false;
      state.fcForm.patient_condition.icterus = cond.icterus || false;
      state.fcForm.patient_condition.LAP = cond.LAP || false;
      state.fcForm.patient_condition.edema_feet = cond.edema_feet || false;
      state.fcForm.patient_condition.clubbing = cond.clubbing || false;
      state.fcForm.patient_condition.cyanosis = cond.cyanosis || false;

      // Skip complaints, past_history, personal_H_O (leave empty)
      state.fcForm.patient_condition.complaints = [];
      state.fcForm.patient_condition.past_history = [];
      state.fcForm.patient_condition.personal_H_O = [];
    },
    setPastHistoryFromPatientData: (state, action) => {
      const condition = action.payload?.patient_condition || {};

      state.pastHistory.complaints = condition.complaints || [];
      state.pastHistory.past_history = condition.past_history || [];
      state.pastHistory.personal_H_O = condition.personal_H_O || [];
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
