import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDoctor = createGenericThunk('doctor/fetchDOpd', async () => {
  const data = await apiGet(API_ENDPOINTS.DOCTORS);
  return data.data || [];
});

export const createDoctor = createGenericThunk('doctor/createOpd', async (data) => {
  const res = await apiPost(API_ENDPOINTS.DOCTORS, data);
  console.log(res, data, "create doctor res");
  return res.data || [];
}
);

export const updateDoctor = createGenericThunk('doctor/updateOpd', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.DOCTORS}/${id}/`, data);
  return res.data || [];
}
);

export const deleteDoctor = createGenericThunk('doctor/deleteOpd', async (id) => {
  await apiDelete(`${API_ENDPOINTS.DOCTORS}/${id}/`);
  return id;
});


const doctorSlice = createEntitySlice({
  name: 'doctor',
  fetchThunk:  fetchDoctor,
  createThunk: createDoctor,
  updateThunk: updateDoctor,
  deleteThunk: deleteDoctor,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
  customReducers: {
    setStatusIdle: (state) => {
      state.status = "idle"
    }
  }
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  setStatusIdle
} = doctorSlice.actions;




// Export selectors
export const selectAllDoctor = state => state.doctor.items;
// export const selectDoctorById = (state, doctorId) => 
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectDoctorStatus = state => state.doctor.status;
export const selectDoctorError = state => state.doctor.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;


export default doctorSlice.reducer;
