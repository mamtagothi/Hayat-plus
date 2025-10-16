import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDdoctorSpecialization = createGenericThunk('doctorSpecialization/fetchAllOpd', async () => {
  let results = [];
  let url = API_ENDPOINTS.SPECIALIZATION;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createdoctorSpecialization = createGenericThunk('doctorSpecialization/createOpd', async (data) => {
  const res = await apiPost(API_ENDPOINTS.SPECIALIZATION, data);
  console.log(res, data, "create doctorSpecialization res");
  return res.data || [];
}
);

export const updatedoctorSpecialization = createGenericThunk('doctorSpecialization/updateOpd', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.SPECIALIZATION}/${id}/`, data);
  console.log(res, data, "update doctorSpecialization res");
  return res.data || [];
}
);

export const deletedoctorSpecialization = createGenericThunk('doctorSpecialization/deleteOpd', async (id) => {
  await apiDelete(`${API_ENDPOINTS.SPECIALIZATION}/${id}/`);
  return id;
});


const doctorSpecializationSlice = createEntitySlice({
  name: 'doctorSpecialization',
  fetchThunk:  fetchDdoctorSpecialization,
  createThunk: createdoctorSpecialization,
  updateThunk: updatedoctorSpecialization,
  deleteThunk: deletedoctorSpecialization,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = doctorSpecializationSlice.actions;


// Export selectors
export const selectAlldoctorSpecialization = state => state.doctorSpecialization.items;
export const selectdoctorSpecializationStatus = state => state.doctorSpecialization.status;
export const selectdoctorSpecializationError = state => state.doctorSpecialization.error;

export default doctorSpecializationSlice.reducer;
