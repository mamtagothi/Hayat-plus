import { useDispatch } from "react-redux";
import { createVisit, deleteVisit, updateVisit } from "../models/sub admin/visitSlice.js";

function useVisitVM() {
  const dispatch = useDispatch();

  const createVisitData = async (data) => {
     return dispatch(createVisit(data)).unwrap();
  };

  const deleteVisitData = (id) => {
    return dispatch(deleteVisit(id));
  }

  const updateVisitData = async (id, data) => {
    return dispatch(updateVisit({id, data})).unwrap();
  }

  return {
    createVisitData,
    deleteVisitData,
    updateVisitData
  };
}

export default useVisitVM;
