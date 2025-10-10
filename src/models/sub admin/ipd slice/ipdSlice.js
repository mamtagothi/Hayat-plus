import API_ENDPOINTS from "../../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../../utils/apiUtils";
import createEntitySlice from "../../../utils/createEntitySlice";
import { createGenericThunk } from "../../../utils/thunkFactory";

export const fetchIpd = createGenericThunk("ipd/fetchDIpd", async () => {
  const data = await apiGet(API_ENDPOINTS.IPD);
  return data.data || [];
});

export const createIpd = createGenericThunk("ipd/createIpd", async (data) => {
  const res = await apiPost(API_ENDPOINTS.IPD, data);
  console.log(res);
  return res.data || [];
});

export const updateIpd = createGenericThunk(
  "ipd/updateIpd",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.IPD}/${id}/`, data);
    console.log("IPD created:", res);
    return res.data || [];
  }
);

export const deleteIpd = createGenericThunk("ipd/deleteIpd", async (id) => {
  await apiDelete(`${API_ENDPOINTS.IPD}/${id}/`);
  return id;
});

const ipdSlice = createEntitySlice({
  name: "ipd",
  fetchThunk: fetchIpd,
  createThunk: createIpd,
  updateThunk: updateIpd,
  deleteThunk: deleteIpd,
  customReducers: {
    updateFormField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
    resetFormData: (state) => {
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
    setExistingData: (state, action) => {
      state.existingData = action.payload;
    },
    mergeIntoPatchArray: (state, action) => {
      const { field, datetime, staff_data, chief_complaints } = action.payload;

      if (!Array.isArray(state.patchReqFormData[field])) {
        state.patchReqFormData[field] = [];
      }

      // Convert to date-only string (YYYY-MM-DD)
      const dateKey = new Date(datetime).toISOString().slice(0, 10);
      const staffId = Number(staff_data);

      const existingEntry = state.patchReqFormData[field].find(
        (item) =>
          new Date(item.datetime).toISOString().slice(0, 10) === dateKey &&
          Number(item.staff_data) === staffId
      );

      if (existingEntry) {
        // Merge complaints
        existingEntry.chief_complaints.push(...chief_complaints);
      } else {
        // Create new entry with original datetime
        state.patchReqFormData[field].push({
          datetime, // Keep original datetime
          staff_data: staffId,
          chief_complaints: [...chief_complaints], // Clone array
        });
      }
    },
    updateExamination: (state, action) => {
      const { entry, section } = action.payload; // `section` = 'general_examination' or 'systematic_examination'
      const date = entry.date_time;

      if (!Array.isArray(state.patchReqFormData[section])) {
        state.patchReqFormData[section] = [];
      }

      const list = state.patchReqFormData[section];

      const existingIndex = list.findIndex((item) => item.date_time === date);

      if (existingIndex !== -1) {
        list[existingIndex] = {
          ...list[existingIndex],
          ...entry,
        };
      } else {
        list.push(entry);
      }
    },
    updateOrAppendTreatment: (state, action) => {
      const { staff_id, datetime, treatment } = action.payload;

      if (!Array.isArray(state.patchReqFormData.daily_given_treatment)) {
        state.patchReqFormData.daily_given_treatment = [];
      }

      const dateKey = new Date(datetime).toISOString().slice(0, 10);
      const existingIndex =
        state.patchReqFormData.daily_given_treatment.findIndex(
          (item) =>
            new Date(item.datetime).toISOString().slice(0, 10) === dateKey &&
            Number(item.staff_id) === Number(staff_id)
        );

      if (existingIndex !== -1) {
        state.patchReqFormData.daily_given_treatment[
          existingIndex
        ].given_treatment.push(treatment);
      } else {
        state.patchReqFormData.daily_given_treatment.push({
          datetime,
          staff_id,
          given_treatment: [treatment],
        });
      }
    },
    removeTreatmentItem: (state, action) => {
      const { mainIndex, subIndex } = action.payload;

      const list = state.patchReqFormData.daily_given_treatment;

      if (
        Array.isArray(list) &&
        list[mainIndex] &&
        Array.isArray(list[mainIndex].given_treatment)
      ) {
        list[mainIndex].given_treatment.splice(subIndex, 1);

        // Optionally remove the entire entry if no treatment left
        if (list[mainIndex].given_treatment.length === 0) {
          list.splice(mainIndex, 1);
        }
      }
    },
    updatePatchFormField: (state, action) => {
      const { name, value } = action.payload;
      state.patchReqFormData[name] = value;
    },
    resetPatchReqFormData: (state) => {
      state.patchReqFormData = {
        past_historys: [],
        daily_chief_complaints: [],
        general_examination: [],
        systemetic_examination: [],
        daily_examination: [],
        daily_given_treatment: [],
        given_medicine: [],
        payment_details: [],
        dd_note: "",
        provisional_diagnosis: [],
        personal_H_O: [],
      };
    },
    setStatusIdle: (state) => {
      state.status = "idle";
    },
    setcurrentPatient: (state, action) => {
      state.currentItem = action.payload;
    },
    removeInvestigation: (state, action) => {
      const index = action.payload;
      if (
        state.currentItem &&
        Array.isArray(state.currentItem.investigation_chart)
      ) {
        state.currentItem.investigation_chart.splice(index, 1);
      }
    },
    removeBpSugar: (state, action) => {
      const index = action.payload;
      if (
        state.currentItem &&
        Array.isArray(state.currentItem.bp_sugar_chart)
      ) {
        state.currentItem.bp_sugar_chart.splice(index, 1);
      }
    },
  },
  initialStateOverrides: {
    items: [], // Will store ipd list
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
      past_historys: [],
      daily_chief_complaints: [],
      general_examination: [],
      systemetic_examination: [],
      daily_examination: [],
      daily_given_treatment: [],
      given_medicine: [],
      payment_details: [],
      dd_note: "", // for discharge note,
      provisional_diagnosis: [],
      personal_H_O: [],
    },
    existingData: {
      past_historys: [],
      daily_chief_complaints: [],
      general_examination: [],
      systemetic_examination: [],
      daily_examination: [],
      daily_given_treatment: [],
      given_medicine: [],
      payment_details: [],
      dd_note: "", // or null
    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  updateFormField,
  resetFormData,
  updatePatchForm,
  removeFromPatchArray,
  setExistingData,
  updateOrAppendTreatment,
  removeTreatmentItem,
  updatePatchFormField,
  resetPatchReqFormData,
  setStatusIdle,
  setcurrentPatient,
} = ipdSlice.actions;

// Export selectors
export const selectAllIpd = (state) => state.ipd.items;
export const selectedPatient = (state) => state.ipd.currentItem;
export const selectIpdStatus = (state) => state.ipd.status;
export const selectIpdError = (state) => state.ipd.error;
export const existingData = (state) => state.ipd.existingData;

export default ipdSlice.reducer;
