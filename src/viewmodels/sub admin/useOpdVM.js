import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDOpd,
  createOpd,
  selectAllOpd,
  selectOpdStatus,
  selectOpdError,
  updateOpd,
  setStatusIdle
} from "../../models/sub admin/opdSlice";
import axios from "axios";

export const useOpdViewModel = () => {
  const dispatch = useDispatch();

  const patients = useSelector(selectAllOpd);
  const status = useSelector(selectOpdStatus);
  const error = useSelector(selectOpdError);

  const createNewOpd = async (data) => {
    return dispatch(createOpd(data));
  };

  const updateExistingOpd = (id, data) => {
    return dispatch(updateOpd(id, data));
  }

  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  useEffect(() => {
    axios
      .get("https://hayatplus.pythonanywhere.com/service/")
      .then((res) => setServices(res.data.data));
    axios
      .get("https://hayatplus.pythonanywhere.com/doctor/")
      .then((res) => setDoctors(res.data.data));
  }, []);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchDOpd());
    }
  }, [dispatch, status]);

  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [addedServices, setAddedServices] = useState([]);
  const handleAddService = () => {
    const service = services.find((s) => s.id === parseInt(selectedServiceId));
    if (service && !addedServices.some((s) => s.id === service.id)) {
      setAddedServices([...addedServices, service]);
    }
  };
  const handleRemoveService = (id) => {
    setAddedServices(addedServices.filter((s) => s.id !== id));
  };
  const totalAmount = addedServices.reduce(
    (acc, s) => acc + s.service_price,
    0
  );

    const todaysTotalCollection = (data) => {
    return data?.reduce(
    (sum, patient) => sum + (patient.total_amount || 0),
    0
  );
  }

  const changeStatus = () => {
    dispatch(setStatusIdle());
  }

  return {
    patients,
    error,
    isLoading: status === "loading",
    isError: status === "failed",
    createNewOpd,
    services,
    doctors,
    handleAddService,
    handleRemoveService,
    totalAmount,
    setSelectedServiceId,
    selectedServiceId,
    addedServices,
    setAddedServices,
    updateExistingOpd,
    todaysTotalCollection,
    changeStatus
    };
};
