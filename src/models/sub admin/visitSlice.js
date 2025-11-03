import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDVisit = createGenericThunk('visit/fetchAllVisit', async () => {
  let results = [];
  let url = API_ENDPOINTS.VISIT;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createVisit = createGenericThunk('visit/createVisit', async (data) => {
  const res = await apiPost(API_ENDPOINTS.VISIT, data);
  console.log(res, data, "create visit res");
  return res.data || [];
}
);

export const updateVisit = createGenericThunk('visit/updateVisit', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.VISIT}${id}/`, data);
  console.log(res, data, "update visit res");
  return res.data || [];
}
);

export const deleteVisit = createGenericThunk('visit/deleteVisit', async (id) => {
  await apiDelete(`${API_ENDPOINTS.VISIT}/${id}/`);
  return id;
});


const visitSlice = createEntitySlice({
  name: 'visit',
  fetchThunk:  fetchDVisit,
  createThunk: createVisit,
  updateThunk: updateVisit,
  deleteThunk: deleteVisit,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = visitSlice.actions;




// Export selectors
// export const selectAllOpd = state => state.visit.items;
// export const selectOpdStatus = state => state.visit.status;
// export const selectOpdError = state => state.visit.error;


export default visitSlice.reducer;
