import API_ENDPOINTS from "../../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../../utils/apiUtils";
import createEntitySlice from "../../../utils/createEntitySlice";
import { createGenericThunk } from "../../../utils/thunkFactory";

export const fetchHospitalService = createGenericThunk('hospitalService/fetchAllOpd', async () => {
  let results = [];
  let url = API_ENDPOINTS.HOSPITAL_SERVICE;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createHospitalService = createGenericThunk('hospitalService/createOpd', async (data) => {
  const res = await apiPost(API_ENDPOINTS.HOSPITAL_SERVICE, data);
  console.log(res, data, "create hospitalService res");
  return res.data || [];
}
);

export const updateHospitalService = createGenericThunk('hospitalService/updateOpd', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.HOSPITAL_SERVICE}/${id}/`, data);
  console.log(res, data, "update hospitalService res");
  return res.data || [];
}
);

export const deleteHospitalService = createGenericThunk('hospitalService/deleteOpd', async (id) => {
  await apiDelete(`${API_ENDPOINTS.HOSPITAL_SERVICE}/${id}/`);
  return id;
});


const hospitalServiceSlice = createEntitySlice({
  name: 'hospitalService',
  fetchThunk:  fetchHospitalService,
  createThunk: createHospitalService,
  updateThunk: updateHospitalService,
  deleteThunk: deleteHospitalService,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = hospitalServiceSlice.actions;




// Export selectors
export const selectAllHospitalService = state => state.hospitalService.items;
export const selectHospitalServiceStatus = state => state.hospitalService.status;
export const selectHospitalServiceError = state => state.hospitalService.error;


export default hospitalServiceSlice.reducer;
