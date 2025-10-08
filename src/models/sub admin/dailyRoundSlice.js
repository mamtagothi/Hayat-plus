import API_ENDPOINTS from "../../api/apiConfig";
import { apiGet, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDailyRound = createGenericThunk(
  "DailyRound/fetchAllDailyRound",
  async () => {
    let results = [];
    let url = API_ENDPOINTS.DAILYROUND;

    while (url) {
      const res = await apiGet(url);
      results = [...results, ...res.data];
      url = res.next; // keep looping until no next page
    }

    return results;
  }
);

export const createDailyRound = createGenericThunk(
  "DailyRound/createDailyRound",
  async (data) => {
    const res = await apiPost(API_ENDPOINTS.DAILYROUND, data);
    console.log(res, data, "create opd res");
    return res.data || [];
  }
);

const dailyRoundSlice = createEntitySlice({
  name: "DailyRound",
  fetchThunk: fetchDailyRound,
  createThunk: createDailyRound,
  customReducers: {
    addChiefComplaintsToPayload: (state, action) => {
      if (!state.patchReqFormData.daily_chief_complaints) {
        state.patchReqFormData.daily_chief_complaints = [];
      }
      state.patchReqFormData.daily_chief_complaints.push(action.payload);
    },
    removeFromComplaintsPayload: (state, action) => {
      state.patchReqFormData.daily_chief_complaints = state.patchReqFormData.daily_chief_complaints.filter((d, i) => i != action.payload);
    },
    addStaffToPayload: (state, action) => {
      state.patchReqFormData.staff_data = action.payload;
    },
    addDataTodaily_examinationPayload: (state, action) => {
      const {name, value } = action.payload;
      state.patchReqFormData.daily_examination[0][name] = value;
    },
    addSpecialNotes: (state, action) => {
      state.patchReqFormData.special_notes = action.payload;
    },
    addPatientData: (state, action) => {
      state.patchReqFormData.ipd_data = action.payload;
    },
    add_daily_given_treatmentToPayload: (state, action) => {
      state.patchReqFormData.daily_given_treatment.push(action.payload);
    },
    removeAdd_daily_given_treatmentFromPayload: (state, action) => {
      state.patchReqFormData.daily_given_treatment = state.patchReqFormData.daily_given_treatment.filter((d, i) => i != action.payload);
    }
  },
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
    patchReqFormData: {
      daily_chief_complaints: [],
      staff_data: "",
      daily_examination: [{
        BP: "",
        PR: "",
        SPO2: "",
        date_time: new Date().toISOString(),
      }],
      special_notes: "",
      ipd_data: null,
      daily_given_treatment: []

    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
} = dailyRoundSlice.actions;

// Export selectors
export const selectAllDailyRound = (state) => state.DailyRound.items;
export const selectDailyRoundStatus = (state) => state.DailyRound.status;
export const selectDailyRoundError = (state) => state.DailyRound.error;
export const payload = (state) => state.DailyRound.patchReqFormData;
export const patchDataState = (state) => state.DailyRound.patchReqFormData;

export default dailyRoundSlice.reducer;
