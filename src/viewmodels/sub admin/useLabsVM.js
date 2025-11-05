import { useDispatch, useSelector } from "react-redux";
import {
  selectAllLab,
  selectLabStatus,
  fetchDLab,
  createLab,
  updateLab,
  deleteLab
} from "../../models/sub admin/labSlice.js";
import { useEffect } from "react";

function useLabVM() {
  const dispatch = useDispatch();

  const status = useSelector(selectLabStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDLab());
    }
  });

  const allLabsData = useSelector(selectAllLab);

  const todaysTotalCollection = (arr) =>
    arr.reduce((sum, l) => sum + Number(l.total_amount || 0), 0);

  const createLabData = async (data) => {
    return dispatch(createLab(data))
  }

  const updateLabData = async (id, data) => {
    return dispatch(updateLab({id, data}))
  }

  const deleteLabData = async (id) => {   
    return dispatch(deleteLab(id));
  }

  return {
    allLabsData,
    loading: status === "loading",
    todaysTotalCollection,
    createLabData,
    updateLabData,
    deleteLabData
  };
}

export default useLabVM;
