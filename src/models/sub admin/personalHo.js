import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchpersonalHo = createGenericThunk('personalHo/fetchDOpd', async () => {
  let results = [];
  let url = API_ENDPOINTS.PERSNAL_HO;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createpersonalHo = createGenericThunk('personalHo/createOpd', async (data) => {
  const res = await apiPost(API_ENDPOINTS.PERSNAL_HO, data);
  console.log(res, data, "create personalHo res");
  return res.data || [];
}
);

export const updatepersonalHo = createGenericThunk('personalHo/updateOpd', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.PERSNAL_HO}/${id}/`, data);
  console.log(res, data, "update personalHo res");
  return res.data || [];
}
);

export const deletepersonalHo = createGenericThunk('personalHo/deleteOpd', async (id) => {
  await apiDelete(`${API_ENDPOINTS.PERSNAL_HO}/${id}/`);
  return id;
});


const personalHoSlice = createEntitySlice({
  name: 'personalHo',
  fetchThunk:  fetchpersonalHo,
  createThunk: createpersonalHo,
  updateThunk: updatepersonalHo,
  deleteThunk: deletepersonalHo,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = personalHoSlice.actions;


// Export selectors
export const selectAllPersonalHo = state => state.personalHo.items;
export const selectPersonalStatus = state => state.personalHo.status;
export const selectPersonalError = state => state.personalHo.error;


export default personalHoSlice.reducer;
