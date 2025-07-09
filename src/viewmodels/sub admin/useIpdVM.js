import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchIpd,
  selectIpdStatus,
  createIpd,
  deleteIpd,
} from "../../models/sub admin/ipdSlice";
import swal from "sweetalert2";

function useIpdVM() {
  const dispatch = useDispatch();
  const status = useSelector(selectIpdStatus);
  const patients = useSelector((state) => state.ipd.items);

  const formData = useSelector((state) => state.ipd.formData);

  const updateFormField = (name, value) => {
    dispatch({ type: "ipd/updateFormField", payload: { name, value } });
  };

  const resetFormData = () => {
    dispatch(resetFormData());
  };

  const addIpd = (data) => {
    return dispatch(createIpd(data));
  };

  const removeIpd = (id) => {
    dispatch(deleteIpd(id));
  };

const handleDelete = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this IPD entry?");
  if (confirmDelete) {
    removeIpd(id);
  }
};


  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchIpd());
    }
  }, [status, dispatch]);

  return {
    loading: status === "loading",
    patients,
    error: status === "failed",
    addIpd,
    formData,
    updateFormField,
    resetFormData,
    handleDelete,
  };
}

export default useIpdVM;
