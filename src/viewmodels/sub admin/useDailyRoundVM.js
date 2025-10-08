import { useEffect } from 'react';
import { fetchDailyRound, selectDailyRoundStatus, selectAllDailyRound, payload, createDailyRound, patchDataState } from '../../models/sub admin/dailyRoundSlice.js';
import { useDispatch, useSelector } from "react-redux"


const useDailyRoundVM = () => {

    const dispatch = useDispatch();
    const dataToSend = useSelector(payload);

    const status = useSelector(selectDailyRoundStatus);

    useEffect(() =>  {
        if(status  ===  "idle") {
            dispatch(fetchDailyRound());
        }
    }, [dispatch,  status]);

    const allDailyRoundData =  useSelector(selectAllDailyRound);

const postReq = async () => {
  const data = dataToSend// get current payload from slice
  return await dispatch(createDailyRound(data));
};

const patchReqFormData = useSelector(patchDataState);

    return {
        allDailyRoundData,
        loading: status === "loading",
        postReq,
        patchReqFormData
    }
}

export default useDailyRoundVM;
