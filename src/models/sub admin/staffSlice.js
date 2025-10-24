import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchStaff = createGenericThunk("staff/fetchStaff", async () => {
  let results = [];
  let url = API_ENDPOINTS.STAFF;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createStaff = createGenericThunk(
  "staff/createStaff",
  async (data) => {
    const res = await apiPost(API_ENDPOINTS.STAFF, data);
    console.log(res, data, "create staff res");
    return res || [];
  }
);

export const updateStaff = createGenericThunk(
  "staff/updateStaff",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.STAFF}/${id}/`, data);
    return res || [];
  }
);

export const deleteStaff = createGenericThunk(
  "staff/deleteStaff",
  async (id) => {
    await apiDelete(`${API_ENDPOINTS.STAFF}/${id}/`);
    return id;
  }
);

const staffSlice = createEntitySlice({
  name: "staff",
  fetchThunk: fetchStaff,
  createThunk: createStaff,
  updateThunk: updateStaff,
  deleteThunk: deleteStaff,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
  customReducers: {
    setStatusIdle: (state) => {
      state.status = "idle";
    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  setStatusIdle
} = staffSlice.actions;

// Export selectors
export const selectAllStaff = (state) => state.staff.items;
// export const selectDoctorById = (state, doctorId) =>
//   state.doctors.items.find(doctor => doctor.id === doctorId);
export const selectStaffStatus = (state) => state.staff.status;
export const selectStaffError = (state) => state.staff.error;
// export const selectCurrentDoctor = state => state.doctors.currentItem;

export default staffSlice.reducer;
