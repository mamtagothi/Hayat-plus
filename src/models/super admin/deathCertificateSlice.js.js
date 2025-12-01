import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDeathCertificates = createGenericThunk('deathCertificate/fetchAll', async () => {
  let results = [];
  let url = API_ENDPOINTS.DEATH_CERTIFICATE;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next;
  }
  return results;
});

export const createDeathCertificate = createGenericThunk('deathCertificate/create', async (data) => {
  const res = await apiPost(API_ENDPOINTS.DEATH_CERTIFICATE, data);
  return res.data || [];
});

export const updateDeathCertificate = createGenericThunk('deathCertificate/update', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.DEATH_CERTIFICATE}${id}/`, data);
  return res.data || [];
});

export const deleteDeathCertificate = createGenericThunk('deathCertificate/delete', async (id) => {
  await apiDelete(`${API_ENDPOINTS.DEATH_CERTIFICATE}${id}/`);
  return id;
});

const deathCertificateSlice = createEntitySlice({
  name: 'deathCertificate',
  fetchThunk: fetchDeathCertificates,
  createThunk: createDeathCertificate,
  updateThunk: updateDeathCertificate,
  deleteThunk: deleteDeathCertificate,
  initialStateOverrides: {
    items: [],
    currentItem: null,
  },
});

export const { setCurrentItem: setCurrentDeathCertificate, clearCurrentItem: clearCurrentDeathCertificate, clearErrors } = deathCertificateSlice.actions;

export const selectAllDeathCertificates = state => state.deathCertificate.items;
export const selectDeathCertificateStatus = state => state.deathCertificate.status;
export const selectDeathCertificateError = state => state.deathCertificate.error;

export default deathCertificateSlice.reducer;