import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchBed = createGenericThunk("bed/fetchDBed", async () => {
  const data = await apiGet(API_ENDPOINTS.BEDS);
  // const vacantBed = data.data.filter((n) => n.status === "vacant")
  // return vacantBed || [];
  return data.data || [];
});

export const createBed = createGenericThunk("bed/createBed", async (data) => {
  const res = await apiPost(API_ENDPOINTS.BEDS, data);
  console.log(res, data, "create bed res");
  return res.data || [];
});

export const updateBed = createGenericThunk(
  "bed/updateBed",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.BEDS}/${id}/`, data);
    return res.data || [];
  }
);

export const deleteBed = createGenericThunk("bed/deleteBed", async (id) => {
  const res = await apiDelete(`${API_ENDPOINTS.BEDS}/${id}/`);
    console.log(res, "this is delete res");
  return id;
});

const bedSlice = createEntitySlice({
  name: "bed",
  fetchThunk: fetchBed,
  createThunk: createBed,
  updateThunk: updateBed,
  deleteThunk: deleteBed,
  customReducers: {
    updateFormField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },

    resetFormData: (state) => {
        state.formData = {
            name: "",
            bed_number: ""
        }
    }
  },
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
    formData: {
      name: "",
      bed_number: "",
    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  updateFormField,
  resetFormData
} = bedSlice.actions;

// Export selectors
export const selectAllBed = (state) => state.bed.items;
export const selectBedStatus = (state) => state.bed.status;
export const selectBedError = (state) => state.bed.error;
export const FormData = (state) => state.bed.formData

export default bedSlice.reducer;
