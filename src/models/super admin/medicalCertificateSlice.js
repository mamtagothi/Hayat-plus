import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchMedicalCertificates = createGenericThunk('medicalCertificate/fetchAll', async () => {
  let results = [];
  let url = API_ENDPOINTS.MEDICAL_CERTIFICATE;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next;
  }
  return results;
});

export const createMedicalCertificate = createGenericThunk('medicalCertificate/create', async (data) => {
  const res = await apiPost(API_ENDPOINTS.MEDICAL_CERTIFICATE, data);
  return res.data || [];
});

export const updateMedicalCertificate = createGenericThunk('medicalCertificate/update', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.MEDICAL_CERTIFICATE}${id}/`, data);
  return res.data || [];
});

export const deleteMedicalCertificate = createGenericThunk('medicalCertificate/delete', async (id) => {
  await apiDelete(`${API_ENDPOINTS.MEDICAL_CERTIFICATE}${id}/`);
  return id;
});

const medicalCertificateSlice = createEntitySlice({
  name: 'medicalCertificate',
  fetchThunk: fetchMedicalCertificates,
  createThunk: createMedicalCertificate,
  updateThunk: updateMedicalCertificate,
  deleteThunk: deleteMedicalCertificate,
  initialStateOverrides: {
    items: [],
    currentItem: null,
  },
});

export const { setCurrentItem: setCurrentMedicalCertificate, clearCurrentItem: clearCurrentMedicalCertificate, clearErrors } = medicalCertificateSlice.actions;

export const selectAllMedicalCertificates = state => state.medicalCertificate.items;
export const selectMedicalCertificateStatus = state => state.medicalCertificate.status;
export const selectMedicalCertificateError = state => state.medicalCertificate.error;

export default medicalCertificateSlice.reducer;