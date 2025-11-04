import { useDispatch } from "react-redux";
import { createVisit, deleteVisit } from "../models/sub admin/visitSlice.js";

function useVisitVM() {
  const dispatch = useDispatch();

  const createVisitData = async (data) => {
     return dispatch(createVisit(data)).unwrap();
  };

  const deleteVisitData = (id) => {
    return dispatch(deleteVisit(id));
  }

  return {
    createVisitData,
    deleteVisitData
  };
}

export default useVisitVM;
