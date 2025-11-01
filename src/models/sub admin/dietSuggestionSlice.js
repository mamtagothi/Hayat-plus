import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDiagnosis = createGenericThunk('dietSuggestion/fetchDiagnosis', async () => {
  let results = [];
  let url = API_ENDPOINTS.DIET;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createDiagnosis = createGenericThunk('dietSuggestion/createDiagnosis', async (data) => {
  const res = await apiPost(API_ENDPOINTS.DIET, data);
  console.log(res, data, "create dietSuggestion res");
  return res.data || [];
}
);

export const updateDiagnosis = createGenericThunk('dietSuggestion/updateDiagnosis', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.DIET}/${id}/`, data);
  console.log(res, data, "update dietSuggestion res");
  return res.data || [];
}
);

export const deleteDiagnosis = createGenericThunk('dietSuggestion/deleteDiagnosis', async (id) => {
  await apiDelete(`${API_ENDPOINTS.DIET}/${id}/`);
  return id;
});


const dietSuggestionSlice = createEntitySlice({
  name: 'dietSuggestion',
  fetchThunk:  fetchDiagnosis,
  createThunk: createDiagnosis,
  updateThunk: updateDiagnosis,
  deleteThunk: deleteDiagnosis,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = dietSuggestionSlice.actions;


// Export selectors
export const selectAllDiagnosis = state => state.dietSuggestion.items;
// export const selectDoctorById = (state, doctorId) => 
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectDiagnosisStatus = state => state.dietSuggestion.status;
export const selectDiagnosisError = state => state.dietSuggestion.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;

export default dietSuggestionSlice.reducer;
