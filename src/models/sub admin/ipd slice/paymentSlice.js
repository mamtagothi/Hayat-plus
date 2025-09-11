import API_ENDPOINTS from "../../../api/apiConfig";
import { apiDelete } from "../../../utils/apiUtils";
import createEntitySlice from "../../../utils/createEntitySlice";
import { createGenericThunk } from "../../../utils/thunkFactory";

export const deletePayment = createGenericThunk('payment/deletePayment', async ({id, index}) => {
  await apiDelete(`${API_ENDPOINTS.IPD_PAYMENT}/${id}/update_payment/${index}/`);
  return id;
});

const opdSlice = createEntitySlice({
  name: 'opd',
  deleteThunk: deletePayment,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = opdSlice.actions;


export default opdSlice.reducer;
