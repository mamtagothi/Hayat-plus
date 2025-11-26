import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDAd = createGenericThunk("ad/fetchAllAd", async () => {
  let results = [];
  let url = API_ENDPOINTS.AD;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createAd = createGenericThunk("ad/createAd", async (data) => {
  const res = await apiPost(API_ENDPOINTS.AD, data);
  console.log(res, data, "create ad res");
  return res.data || [];
});

export const updateAd = createGenericThunk(
  "ad/updateAd",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.AD}${id}/`, data);
    console.log(res, data, "update ad res");
    return res.data || [];
  }
);

export const deleteAd = createGenericThunk("ad/deleteAd", async (id) => {
  await apiDelete(`${API_ENDPOINTS.AD}${id}/`);
  return id;
});

const adSlice = createEntitySlice({
  name: "ad",
  fetchThunk: fetchDAd,
  createThunk: createAd,
  updateThunk: updateAd,
  deleteThunk: deleteAd,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
  customReducers: {
    setStatusIdle: (state) => {
      state.status = "idle";
    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  setStatusIdle,
} = adSlice.actions;

// Export selectors
export const selectAllAd = (state) => state.ad.items;
export const selectOpdStatus = (state) => state.ad.status;
export const selectOpdError = (state) => state.ad.error;

export default adSlice.reducer;
