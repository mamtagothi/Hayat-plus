import API_ENDPOINTS from "../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDStaffTransaction = createGenericThunk('staffTransaction/fetchAllOpd', async () => {
  let results = [];
  let url = API_ENDPOINTS.STAFF_TRANSACTION;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createStaffTransaction = createGenericThunk('staffTransaction/createOpd', async (data) => {
  const res = await apiPost(API_ENDPOINTS.STAFF_TRANSACTION, data);
  console.log(res, data, "create staffTransaction res");
  return res.data || [];
}
);

export const updateStaffTransaction = createGenericThunk('staffTransaction/updateOpd', async ({ id, data }) => {
  const res = await apiPatch(`${API_ENDPOINTS.STAFF_TRANSACTION}${id}/`, data);
  console.log(res, data, "update staffTransaction res");
  return res.data || [];
}
);

export const deleteStaffTransaction = createGenericThunk('staffTransaction/deleteOpd', async (id) => {
  await apiDelete(`${API_ENDPOINTS.STAFF_TRANSACTION}/${id}/`);
  return id;
});


const staffTransactionSlice = createEntitySlice({
  name: 'staffTransaction',
  fetchThunk:  fetchDStaffTransaction,
  createThunk: createStaffTransaction,
  updateThunk: updateStaffTransaction,
  deleteThunk: deleteStaffTransaction,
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
} = staffTransactionSlice.actions;




// Export selectors
export const selectAllStaffTransaction = state => state.staffTransaction.items;
export const selectStaffTransactionStatus = state => state.staffTransaction.status;
export const selectStaffTransactionError = state => state.staffTransaction.error;


export default staffTransactionSlice.reducer;
