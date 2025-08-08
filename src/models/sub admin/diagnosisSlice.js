import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDiagnosis = createGenericThunk('diagnosis/fetchDiagnosis', async () => {
  const data = await apiGet(API_ENDPOINTS.DIAGNOSIS);
  return data.data || [];
});

export const createDiagnosis = createGenericThunk('diagnosis/createDiagnosis', async (data) => {
  const res = await apiPost(API_ENDPOINTS.DIAGNOSIS, data);
  console.log(res, data, "create diagnosis res");
  return res.data || [];
}
);

export const updateDiagnosis = createGenericThunk('diagnosis/updateDiagnosis', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.DIAGNOSIS}/${id}/`, data);
  console.log(res, data, "update diagnosis res");
  return res.data || [];
}
);

export const deleteDiagnosis = createGenericThunk('diagnosis/deleteDiagnosis', async (id) => {
  await apiDelete(`${API_ENDPOINTS.DIAGNOSIS}/${id}/`);
  return id;
});


const diagnosisSlice = createEntitySlice({
  name: 'diagnosis',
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
} = diagnosisSlice.actions;


// Export selectors
export const selectAllDiagnosis = state => state.diagnosis.items;
// export const selectDoctorById = (state, doctorId) => 
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectDiagnosisStatus = state => state.diagnosis.status;
export const selectDiagnosisError = state => state.diagnosis.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;

export default diagnosisSlice.reducer;
