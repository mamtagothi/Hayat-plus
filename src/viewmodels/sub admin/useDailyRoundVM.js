import { useEffect } from 'react';
import { fetchDailyRound, selectDailyRoundStatus, selectAllDailyRound } from '../../models/sub admin/dailyRoundSlice.js';
import { useDispatch, useSelector } from "react-redux"


const useDailyRoundVM = () => {

    const dispatch = useDispatch();

    const status = useSelector(selectDailyRoundStatus);

    useEffect(() =>  {
        if(status  ===  "idle") {
            dispatch(fetchDailyRound());
        }
    }, [dispatch,  status]);

    const allDailyRoundData =  useSelector(selectAllDailyRound);

    return {
        allDailyRoundData,
        loading: status === "loading"
    }
}

export default useDailyRoundVM;