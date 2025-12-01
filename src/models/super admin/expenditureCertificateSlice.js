import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchExpenditureCertificates = createGenericThunk('expenditureCertificate/fetchAll', async () => {
  let results = [];
  let url = API_ENDPOINTS.EXPENDITURE_CERTIFICATE;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next;
  }
  return results;
});

export const createExpenditureCertificate = createGenericThunk('expenditureCertificate/create', async (data) => {
  const res = await apiPost(API_ENDPOINTS.EXPENDITURE_CERTIFICATE, data);
  return res.data || [];
});

export const updateExpenditureCertificate = createGenericThunk('expenditureCertificate/update', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.EXPENDITURE_CERTIFICATE}${id}/`, data);
  return res.data || [];
});

export const deleteExpenditureCertificate = createGenericThunk('expenditureCertificate/delete', async (id) => {
  await apiDelete(`${API_ENDPOINTS.EXPENDITURE_CERTIFICATE}${id}/`);
  return id;
});

const expenditureCertificateSlice = createEntitySlice({
  name: 'expenditureCertificate',
  fetchThunk: fetchExpenditureCertificates,
  createThunk: createExpenditureCertificate,
  updateThunk: updateExpenditureCertificate,
  deleteThunk: deleteExpenditureCertificate,
  initialStateOverrides: {
    items: [],
    currentItem: null,
  },
});

export const { setCurrentItem: setCurrentExpenditureCertificate, clearCurrentItem: clearCurrentExpenditureCertificate, clearErrors } = expenditureCertificateSlice.actions;

export const selectAllExpenditureCertificates = state => state.expenditureCertificate.items;
export const selectExpenditureCertificateStatus = state => state.expenditureCertificate.status;
export const selectExpenditureCertificateError = state => state.expenditureCertificate.error;

export default expenditureCertificateSlice.reducer;