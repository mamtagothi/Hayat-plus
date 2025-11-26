import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchMedicine = createGenericThunk(
  "medicine/fetchMedicine",
  async () => {
    let results = [];
    let url = API_ENDPOINTS.MEDICINE;

    while (url) {
      const res = await apiGet(url);
      results = [...results, ...res.data];
      url = res.next; // keep looping until no next page
    }

    return results;
  }
);

export const createMedicine = createGenericThunk(
  "medicine/createMedicine",
  async (data) => {
    const res = await apiPost(API_ENDPOINTS.MEDICINE, data);
    console.log(res, data, "create medicine res");
    return res.data || [];
  }
);

export const updateMedicine = createGenericThunk(
  "medicine/updateMedicine",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.MEDICINE}/${id}/`, data);
    return res.data || [];
  }
);

export const deleteMedicine = createGenericThunk(
  "medicine/deleteMedicine",
  async (id) => {
    await apiDelete(`${API_ENDPOINTS.MEDICINE}${id}/`);
    return id;
  }
);

const medicineSlice = createEntitySlice({
  name: "medicine",
  fetchThunk: fetchMedicine,
  createThunk: createMedicine,
  updateThunk: updateMedicine,
  deleteThunk: deleteMedicine,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
} = medicineSlice.actions;

// Export selectors
export const selectAllMedicine = (state) => state.medicine.items;
// export const selectDoctorById = (state, doctorId) =>
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectMedicineStatus = (state) => state.medicine.status;
export const selectMedicineError = (state) => state.medicine.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;

export default medicineSlice.reducer;
