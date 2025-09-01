import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDOpd = createGenericThunk('opd/fetchAllOpd', async () => {
  let results = [];
  let url = API_ENDPOINTS.OPD;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results; // now you have all 81
});

export const createOpd = createGenericThunk('opd/createOpd', async (data) => {
  const res = await apiPost(API_ENDPOINTS.OPD, data);
  console.log(res, data, "create opd res");
  return res.data || [];
}
);

export const updateOpd = createGenericThunk('opd/updateOpd', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.OPD}/${id}/`, data);
  console.log(res, data, "update opd res");
  return res.data || [];
}
);

export const deleteOpd = createGenericThunk('opd/deleteOpd', async (id) => {
  await apiDelete(`${API_ENDPOINTS.OPD}/${id}/`);
  return id;
});


const opdSlice = createEntitySlice({
  name: 'opd',
  fetchThunk:  fetchDOpd,
  createThunk: createOpd,
  updateThunk: updateOpd,
  deleteThunk: deleteOpd,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = opdSlice.actions;




// Export selectors
export const selectAllOpd = state => state.opd.items;
// export const selectDoctorById = (state, doctorId) => 
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectOpdStatus = state => state.opd.status;
export const selectOpdError = state => state.opd.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;


export default opdSlice.reducer;
