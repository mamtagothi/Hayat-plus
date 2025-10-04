import API_ENDPOINTS from "../../api/apiConfig";
import { apiGet, apiPost } from "../../utils/apiUtils";
import createEntitySlice from "../../utils/createEntitySlice";
import { createGenericThunk } from "../../utils/thunkFactory";

export const fetchDailyRound = createGenericThunk('DailyRound/fetchAllDailyRound', async () => {
  let results = [];
  let url = API_ENDPOINTS.DAILYROUND;

  while (url) {
    const res = await apiGet(url);
    results = [...results, ...res.data];
    url = res.next; // keep looping until no next page
  }

  return results;
});

export const createDailyRound = createGenericThunk('DailyRound/createDailyRound', async (data) => {
  const res = await apiPost(API_ENDPOINTS.DAILYROUND, data);
  console.log(res, data, "create opd res");
  return res.data || [];
}
);


const dailyRoundSlice = createEntitySlice({
  name: 'DailyRound',
  fetchThunk:  fetchDailyRound,
  createThunk: createDailyRound,
  initialStateOverrides: {
    items: [], // Will store doctors list
    currentItem: null,
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors
} = dailyRoundSlice.actions;




// Export selectors
export const selectAllDailyRound = state => state.DailyRound.items;
export const selectDailyRoundStatus = state => state.DailyRound.status;
export const selectDailyRoundError = state => state.DailyRound.error;


export default dailyRoundSlice.reducer;
