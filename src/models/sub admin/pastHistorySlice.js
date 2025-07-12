import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchHistory = createGenericThunk('history/fetchHistory', async () => {
  const data = await apiGet(API_ENDPOINTS.PAST_HISTORY);
  return data.data || [];
});

export const createHistory = createGenericThunk('history/createHistory', async (data) => {
  const res = await apiPost(API_ENDPOINTS.PAST_HISTORY, data);
  console.log(res, data, "create history res");
  return res.data || [];
}
);

export const updateHistory = createGenericThunk('history/updateHistory', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.PAST_HISTORY}/${id}/`, data);
  return res.data || [];
}
);

export const deleteHistory = createGenericThunk('history/deleteHistory', async (id) => {
  await apiDelete(`${API_ENDPOINTS.PAST_HISTORY}/${id}/`);
  return id;
});


const historySlice = createEntitySlice({
  name: 'pastHistory',
  fetchThunk:  fetchHistory,
  createThunk: createHistory,
  updateThunk: updateHistory,
  deleteThunk: deleteHistory,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = historySlice.actions;


// Export selectors
export const selectAllHistory = state => state.history.items;
// export const selectDoctorById = (state, doctorId) => 
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectHistoryStatus = state => state.history.status;
export const selectHistoryError = state => state.history.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;

export default historySlice.reducer;
