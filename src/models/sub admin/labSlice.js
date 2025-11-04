import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDLab = createGenericThunk('lab/fetchAllLab', async () => {
  let results = [];
  let url = API_ENDPOINTS.LAB;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createLab = createGenericThunk('lab/createLab', async (data) => {
  const res = await apiPost(API_ENDPOINTS.LAB, data);
  console.log(res, data, "create lab res");
  return res.data || [];
}
);

export const updateLab = createGenericThunk('lab/updateLab', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.LAB}${id}/`, data);
  console.log(res, data, "update lab res");
  return res.data || [];
}
);

export const deleteLab = createGenericThunk('lab/deleteLab', async (id) => {
  await apiDelete(`${API_ENDPOINTS.LAB}/${id}/`);
  return id;
});


const labSlice = createEntitySlice({
  name: 'lab',
  fetchThunk:  fetchDLab,
  createThunk: createLab,
  updateThunk: updateLab,
  deleteThunk: deleteLab,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
  customReducers: {
    setStatusIdle: (state) => {
      state.status = "idle";
    }
  }
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  setStatusIdle
} = labSlice.actions;




// Export selectors
export const selectAllLab = state => state.lab.items;
export const selectLabStatus = state => state.lab.status;
export const selectLabError = state => state.lab.error;


export default labSlice.reducer;
