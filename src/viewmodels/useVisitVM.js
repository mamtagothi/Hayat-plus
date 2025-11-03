import { useDispatch } from "react-redux";
import { createVisit } from "../models/sub admin/visitSlice.js";

function useVisitVM() {
  const dispatch = useDispatch();

  const createVisitData = async (data) => {
     return dispatch(createVisit(data));
  };

  return {
    createVisitData,
  };
}

export default useVisitVM;
