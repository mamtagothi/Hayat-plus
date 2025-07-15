import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchScalp = createGenericThunk('scalp/fetchScalp', async () => {
  const data = await apiGet(API_ENDPOINTS.SCALP);
  return data.data || [];
});

export const createScalp = createGenericThunk('scalp/createScalp', async (data) => {
  const res = await apiPost(API_ENDPOINTS.SCALP, data);
  console.log(res, data, "create scalp res");
  return res.data || [];
}
);

export const updateScalp = createGenericThunk('scalp/updateScalp', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.SCALP}/${id}/`, data);
  return res.data || [];
}
);

export const deleteScalp = createGenericThunk('scalp/deleteScalp', async (id) => {
  await apiDelete(`${API_ENDPOINTS.SCALP}/${id}/`);
  return id;
});


const scalpSlice = createEntitySlice({
  name: 'scalp',
  fetchThunk: fetchScalp,
  createThunk: createScalp,
  updateThunk: updateScalp,
  deleteThunk: deleteScalp,
  initialStateOverrides: {
    items: [], // Will store scalp data list
    currentItem: null,
    formData: {
      bed_data: "",               // Bed ID
      doctor_data: "",            // Doctor ID
      sr_no: "",
      date: "",                   // YYYY-MM-DD
      datetime_admission: "",    // YYYY-MM-DD HH:mm:ss
      patient_name: "",
      age: "",
      gender: "",
      address: "",
      mobile: "",
      // datetime_discharge: "",    // optional; blank at admission
      // fees: "" 
    },
  },
  customReducers: {
    updateFormField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
  },
});


export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  updateFormField
} = scalpSlice.actions;




// Export selectors
export const selectAllScalp = state => state.scalp.items;
// export const selectDoctorById = (state, doctorId) => 
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectScalpStatus = state => state.scalp.status;
export const selectScalpError = state => state.scalp.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;


export default scalpSlice.reducer;
