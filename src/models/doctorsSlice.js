import API_ENDPOINTS from "../api/apiConfig";
import { apiGet, apiPost, apiPatch, apiDelete } from '../utils/apiUtils';
import { createGenericThunk } from '../utils/thunkFactory';
import createEntitySlice from '../utils/createEntitySlice';


export const fetchDoctors = createGenericThunk('doctors/fetchDoctors', async () => {
  const data = await apiGet(API_ENDPOINTS.DOCTORS);
  // Return the array part (adjust if your API uses a different property)
  return data.results || [];
});

export const createDoctor = createGenericThunk('doctors/createDoctor', async (data) =>
  apiPost(API_ENDPOINTS.DOCTORS, data)
);

export const updateDoctor = createGenericThunk('doctors/updateDoctor', async ({ id, data }) =>
  apiPatch(`${API_ENDPOINTS.DOCTORS}/${id}/`, data)
);

export const deleteDoctor = createGenericThunk('doctors/deleteDoctor', async (id) => {
  await apiDelete(`${API_ENDPOINTS.DOCTORS}/${id}/`);
  return id;
});


const doctorsSlice = createEntitySlice({
  name: 'doctors',
  fetchThunk: fetchDoctors,
  createThunk: createDoctor,
  updateThunk: updateDoctor,
  deleteThunk: deleteDoctor,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

// Export actions
// export const { setCurrentDoctor, clearCurrentDoctor, clearErrors } = doctorsSlice.actions;
export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = doctorsSlice.actions;


// Export selectors
export const selectAllDoctors = state => state.doctors.items;
export const selectDoctorById = (state, doctorId) => 
  state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectDoctorsStatus = state => state.doctors.status;
export const selectDoctorsError = state => state.doctors.error;
export const selectCurrentDoctor = state => state.doctors.currentItem;


export default doctorsSlice.reducer;
