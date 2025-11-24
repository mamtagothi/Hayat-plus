import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDOpd,
  createOpd,
  selectAllOpd,
  selectOpdStatus,
  selectOpdError,
  updateOpd,
  setStatusIdle,
} from "../../models/sub admin/opdSlice";
import axios from "axios";
import API_ENDPOINTS from "../../api/apiConfig";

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
  };

  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  useEffect(() => {
    axios.get(API_ENDPOINTS.SERVICE).then((res) => setServices(res.data.data));
    axios.get(API_ENDPOINTS.DOCTORS).then((res) => setDoctors(res.data.data));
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
    return data?.reduce((sum, patient) => sum + (patient.total_amount || 0), 0);
  };

  // Monthly Collection Calculations
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthlyCollections = useMemo(() => {
    const thisMonthPatients = patients.filter((p) => {
      const patientDate = new Date(p.date);
      return (
        patientDate.getMonth() === currentMonth &&
        patientDate.getFullYear() === currentYear
      );
    });

    let cash = 0;
    let upi = 0;
    let online = 0;

    thisMonthPatients.forEach((p) => {
      const amount = parseFloat(p.total_amount) || 0;
      const mode = (p.payment_mode || "").toLowerCase();

      if (mode.includes("cash")) cash += amount;
      else if (
        mode.includes("upi") ||
        mode.includes("gpay") ||
        mode.includes("phonepe") ||
        mode.includes("paytm")  ||
        mode.includes("online") 
      )
        upi += amount;
      else if (
        mode.includes("card") ||
        mode.includes("netbanking")
      )
        online += amount;
      else cash += amount; // fallback to cash if unknown
    });

    return { cash, upi, online };
  }, [patients]);

  const monthlyCash = monthlyCollections.cash;
  const monthlyUPI = monthlyCollections.upi;
  const monthlyOnline = monthlyCollections.online;

  const changeStatus = () => {
    dispatch(setStatusIdle());  
  };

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
    changeStatus,
    monthlyCash,
    monthlyOnline,
    monthlyUPI,
  };
};
