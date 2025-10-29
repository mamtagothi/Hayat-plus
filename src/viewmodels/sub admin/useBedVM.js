import { useEffect } from "react";
import {
  selectAllBed,
  selectBedStatus,
  fetchBed,
  deleteBed,
  FormData,
  createBed,
  updateBed
} from "../../models/sub admin/bedSlice";

import { useDispatch, useSelector } from "react-redux";

const useBedVM = () => {
  const dispatch = useDispatch();

  const allBeds = useSelector(selectAllBed);

  const vacantBeds = allBeds.filter((n) => n.status === "vacant");
  const status = useSelector(selectBedStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchBed());
    }
  }, [status, dispatch]);


  const removeBed = (id) => {
    const changeType = Number(id);

    if(id === "" || id === undefined) {
        alert("select a bed to delete");
        return
    }
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this bed?\nThis action cannot be undone."
    );
    if (confirmDelete) {
      dispatch(deleteBed(changeType));
    }
  };

  const bedFormData = useSelector(FormData);

  const updateBedFormField = (name, value) => {
  dispatch({ type: "bed/updateFormField", payload: { name, value } });
};


  const handleChange = (e) => {
    const {name, value} = e.target

    const modifiedValue = name === "bed_number" ? Number(value) : value

    updateBedFormField(name, modifiedValue);
  }

  const clearForm = () => {
    dispatch({type: 'bed/resetFormData'})
  }

  const addBed = (data) => {
    return dispatch(createBed(data));
  }

  const updataBeddata = (data, id) => {
    return dispatch(updateBed({data, id}))
  }

  const updateBedStatus = (id, data) => {
    dispatch(updateBed(id, data));
  }

  return {
    vacantBeds,
    removeBed,
    bedFormData,
    handleChange,
    clearForm,
    addBed,
    allBeds,
    updateBedStatus,
    updataBeddata
  };
};

export default useBedVM;
