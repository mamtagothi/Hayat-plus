import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDService = createGenericThunk(
  "service/fetchAllService",
  async () => {
    let results = [];
    let url = API_ENDPOINTS.SERVICE;

    while (url) {
      const res = await apiGet(url);
      results = [...results, ...res.data];
      url = res.next; // keep looping until no next page
    }

    return results;
  }
);

export const createService = createGenericThunk(
  "service/createService",
  async (data) => {
    const res = await apiPost(API_ENDPOINTS.SERVICE, data);
    console.log(res, data, "create service res");
    return res.data || [];
  }
);

export const updateService = createGenericThunk(
  "service/updateService",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.SERVICE}${id}/`, data);
    console.log(res, data, "update service res");
    return res.data || [];
  }
);

export const deleteService = createGenericThunk(
  "service/deleteService",
  async (id) => {
    await apiDelete(`${API_ENDPOINTS.SERVICE}${id}/`);
    return id;
  }
);

const serviceSlice = createEntitySlice({
  name: "service",
  fetchThunk: fetchDService,
  createThunk: createService,
  updateThunk: updateService,
  deleteThunk: deleteService,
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
} = serviceSlice.actions;

// Export selectors
export const selectAllOpd = (state) => state.service.items;
export const selectOpdStatus = (state) => state.service.status;
export const selectOpdError = (state) => state.service.error;

export default serviceSlice.reducer;
