import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchBirthCertificates = createGenericThunk('birthCertificate/fetchAll', async () => {
  let results = [];
  let url = API_ENDPOINTS.BIRTH_CERTIFICATE;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next;
  }
  return results;
});

export const createBirthCertificate = createGenericThunk('birthCertificate/create', async (data) => {
  const res = await apiPost(API_ENDPOINTS.BIRTH_CERTIFICATE, data);
  return res.data || [];
});

export const updateBirthCertificate = createGenericThunk('birthCertificate/update', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.BIRTH_CERTIFICATE}${id}/`, data);
  return res.data || [];
});

export const deleteBirthCertificate = createGenericThunk('birthCertificate/delete', async (id) => {
  await apiDelete(`${API_ENDPOINTS.BIRTH_CERTIFICATE}${id}/`);
  return id;
});

const birthCertificateSlice = createEntitySlice({
  name: 'birthCertificate',
  fetchThunk: fetchBirthCertificates,
  createThunk: createBirthCertificate,
  updateThunk: updateBirthCertificate,
  deleteThunk: deleteBirthCertificate,
  initialStateOverrides: {
    items: [],
    currentItem: null,
  },
});

export const { setCurrentItem: setCurrentBirthCertificate, clearCurrentItem: clearCurrentBirthCertificate, clearErrors } = birthCertificateSlice.actions;

export const selectAllBirthCertificates = state => state.birthCertificate.items;
export const selectBirthCertificateStatus = state => state.birthCertificate.status;
export const selectBirthCertificateError = state => state.birthCertificate.error;

export default birthCertificateSlice.reducer;