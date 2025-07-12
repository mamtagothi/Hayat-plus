import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchComplaint = createGenericThunk('complaint/fetchComplaint', async () => {
  const data = await apiGet(API_ENDPOINTS.COMPLAINT);
  return data.data || [];
});

export const createComplaint = createGenericThunk('complaint/createComplaint', async (data) => {
  const res = await apiPost(API_ENDPOINTS.COMPLAINT, data);
  console.log(res, data, "create complaint res");
  return res.data || [];
}
);

export const updateComplaint = createGenericThunk('complaint/updateComplaint', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.COMPLAINT}/${id}/`, data);
  return res.data || [];
}
);

export const deleteComplaint = createGenericThunk('complaint/deleteComplaint', async (id) => {
  await apiDelete(`${API_ENDPOINTS.COMPLAINT}/${id}/`);
  return id;
});


const complaintSlice = createEntitySlice({
  name: 'complaint',
  fetchThunk:  fetchComplaint,
  createThunk: createComplaint,
  updateThunk: updateComplaint,
  deleteThunk: deleteComplaint,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = complaintSlice.actions;


// Export selectors
export const selectAllComplaint = state => state.complaint.items;
// export const selectDoctorById = (state, doctorId) => 
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectComplaintStatus = state => state.complaint.status;
export const selectComplaintError = state => state.complaint.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;


export default complaintSlice.reducer;
