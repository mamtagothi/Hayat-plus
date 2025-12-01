import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchReferCertificates = createGenericThunk('referCertificate/fetchAll', async () => {
  let results = [];
  let url = API_ENDPOINTS.REFER_CERTIFICATE;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next;
  }
  return results;
});

export const createReferCertificate = createGenericThunk('referCertificate/create', async (data) => {
  const res = await apiPost(API_ENDPOINTS.REFER_CERTIFICATE, data);
  return res.data || [];
});

export const updateReferCertificate = createGenericThunk('referCertificate/update', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.REFER_CERTIFICATE}${id}/`, data);
  return res.data || [];
});

export const deleteReferCertificate = createGenericThunk('referCertificate/delete', async (id) => {
  await apiDelete(`${API_ENDPOINTS.REFER_CERTIFICATE}${id}/`);
  return id;
});

const referCertificateSlice = createEntitySlice({
  name: 'referCertificate',
  fetchThunk: fetchReferCertificates,
  createThunk: createReferCertificate,
  updateThunk: updateReferCertificate,
  deleteThunk: deleteReferCertificate,
  initialStateOverrides: {
    items: [],
    currentItem: null,
  },
});

export const { setCurrentItem: setCurrentReferCertificate, clearCurrentItem: clearCurrentReferCertificate, clearErrors } = referCertificateSlice.actions;

export const selectAllReferCertificates = state => state.referCertificate.items;
export const selectReferCertificateStatus = state => state.referCertificate.status;
export const selectReferCertificateError = state => state.referCertificate.error;

export default referCertificateSlice.reducer;