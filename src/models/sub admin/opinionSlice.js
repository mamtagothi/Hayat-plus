import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDOpinion = createGenericThunk(
  "opinion/fetchAllOpinion",
  async () => {
    let results = [];
    let url = API_ENDPOINTS.OPINION;

    while (url) {
      const res = await apiGet(url);
      results = [...results, ...res.data];
      url = res.next; // keep looping until no next page
    }

    return results;
  }
);

export const createOpinion = createGenericThunk(
  "opinion/createOpinion",
  async (data) => {
    const res = await apiPost(API_ENDPOINTS.OPINION, data);
    console.log(res, data, "create opinion res");
    return res.data || [];
  }
);

export const updateOpinion = createGenericThunk(
  "opinion/updateOpinion",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.OPINION}${id}/`, data);
    console.log(res, data, "update opinion res");
    return res.data || [];
  }
);

export const deleteOpinion = createGenericThunk(
  "opinion/deleteOpinion",
  async (id) => {
    await apiDelete(`${API_ENDPOINTS.OPINION}${id}/`);
    return id;
  }
);

const opinionSlice = createEntitySlice({
  name: "opinion",
  fetchThunk: fetchDOpinion,
  createThunk: createOpinion,
  updateThunk: updateOpinion,
  deleteThunk: deleteOpinion,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
} = opinionSlice.actions;

// Export selectors
export const selectAllOpinion = (state) => state.opinion.items;
export const selectOpinionStatus = (state) => state.opinion.status;
export const selectOpinionError = (state) => state.opinion.error;

export default opinionSlice.reducer;
