import API_ENDPOINTS from "../../../api/apiConfig";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../../utils/apiUtils";
import createEntitySlice from "../../../utils/createEntitySlice";
import { createGenericThunk } from "../../../utils/thunkFactory";

export const fetchIpd = createGenericThunk("ipd/fetchDIpd", async () => {
  const data = await apiGet(API_ENDPOINTS.IPD);
  return data.data || [];
});

export const createIpd = createGenericThunk("ipd/createIpd", async (data) => {
  const res = await apiPost(API_ENDPOINTS.IPD, data);
  console.log(res);
  return res.data || [];
});

export const updateIpd = createGenericThunk(
  "ipd/updateIpd",
  async ({ id, data }) => {
    const res = await apiPatch(`${API_ENDPOINTS.IPD}${id}/`, data);
    console.log("IPD created:", res);
    return res.data || [];
  }
);

export const deleteIpd = createGenericThunk("ipd/deleteIpd", async (id) => {
  await apiDelete(`${API_ENDPOINTS.IPD}${id}/`);
  return id;
});

export const deleteIpdServices = createGenericThunk(
  "ipd/deleteIpdServices",
  async (id, index, serviceName) => {
    await apiDelete(
      `${API_ENDPOINTS.DELETEINVESTIGATION}/${id}/${serviceName}/${index}/`
    );
    return id;
  }
);

const ipdSlice = createEntitySlice({
  name: "ipd",
  fetchThunk: fetchIpd,
  createThunk: createIpd,
  updateThunk: updateIpd,
  deleteThunk: deleteIpd,
  customReducers: {
    updateFormField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
    resetFormData: (state) => {
      state.formData = {
        sr_no: "",
        date: "",
        bed_data: "",
        doctor_data: "",
        patient_name: "",
        age: "",
        gender: "",
        address: "",
        mobile: "",
        datetime_admission: "",
        referred_by: "",
        date_of_refer: "",
      };
    },
    addToPatchArray: (state, action) => {
      const { field, item } = action.payload;
      if (!Array.isArray(state.patchReqFormData[field])) {
        state.patchReqFormData[field] = [];
      }
      state.patchReqFormData[field].push(item);
    },
    removeFromPatchArray: (state, action) => {
      const { field, index } = action.payload;
      if (Array.isArray(state.patchReqFormData[field])) {
        state.patchReqFormData[field].splice(index, 1);
      }
    },
    setExistingData: (state, action) => {
      state.existingData = action.payload;
    },
    filterOutExistingData: (state, action) => {
      const { index, name } = action.payload;
      state.existingData[name] = state.existingData[name].filter(
        (d, i) => i != index
      );
    },
    mergeIntoPatchArray: (state, action) => {
      const { field, chief_complaints } = action.payload;

      // Ensure the field array exists
      if (!Array.isArray(state.patchReqFormData[field])) {
        state.patchReqFormData[field] = [];
      }

      // Each complaint has { status, duration, complaints_data }
      const formattedComplaints = chief_complaints.map((item) => ({
        status: item.status,
        duration: item.duration,
        complaints_data: item.complaints_data, // assuming it's just an ID (e.g., 176)
      }));

      // Push into the array
      state.patchReqFormData[field].push(...formattedComplaints);
    },
    updateExamination: (state, action) => {
      const { entry, section } = action.payload; // `section` = 'general_examination' or 'systematic_examination'
      const date = entry.date_time;

      if (!Array.isArray(state.patchReqFormData[section])) {
        state.patchReqFormData[section] = [];
      }

      const list = state.patchReqFormData[section];

      const existingIndex = list.findIndex((item) => item.date_time === date);

      if (existingIndex !== -1) {
        list[existingIndex] = {
          ...list[existingIndex],
          ...entry,
        };
      } else {
        list.push(entry);
      }
    },
    updateOrAppendTreatment: (state, action) => {
      const { staff_id, datetime, treatment } = action.payload;

      if (!Array.isArray(state.patchReqFormData.daily_given_treatment)) {
        state.patchReqFormData.daily_given_treatment = [];
      }

      const dateKey = new Date(datetime).toISOString().slice(0, 10);
      const existingIndex =
        state.patchReqFormData.daily_given_treatment.findIndex(
          (item) =>
            new Date(item.datetime).toISOString().slice(0, 10) === dateKey &&
            Number(item.staff_id) === Number(staff_id)
        );

      if (existingIndex !== -1) {
        state.patchReqFormData.daily_given_treatment[
          existingIndex
        ].given_treatment.push(treatment);
      } else {
        state.patchReqFormData.daily_given_treatment.push({
          datetime,
          staff_id,
          given_treatment: [treatment],
        });
      }
    },
    removeTreatmentItem: (state, action) => {
      const { mainIndex, subIndex } = action.payload;

      const list = state.patchReqFormData.daily_given_treatment;

      if (
        Array.isArray(list) &&
        list[mainIndex] &&
        Array.isArray(list[mainIndex].given_treatment)
      ) {
        list[mainIndex].given_treatment.splice(subIndex, 1);

        // Optionally remove the entire entry if no treatment left
        if (list[mainIndex].given_treatment.length === 0) {
          list.splice(mainIndex, 1);
        }
      }
    },
    updatePatchFormField: (state, action) => {
      const { name, value } = action.payload;
      state.patchReqFormData[name] = value;
    },
    resetPatchReqFormData: (state) => {
      state.patchReqFormData = {
        past_historys: [],
        daily_chief_complaints: [],
        general_examination: [],
        systemetic_examination: [],
        daily_examination: [],
        daily_given_treatment: [],
        given_medicine: [],
        payment_details: [],
        dd_note: "",
        provisional_diagnosis: [],
        personal_H_O: [],
      };
    },
    setStatusIdle: (state) => {
      state.status = "idle";
    },
    setcurrentPatient: (state, action) => {
      state.currentItem = action.payload;
    },
    removeInvestigation: (state, action) => {
      const index = action.payload;
      if (
        state.currentItem &&
        Array.isArray(state.currentItem.investigation_chart)
      ) {
        state.currentItem.investigation_chart.splice(index, 1);
      }
    },
    removeBpSugar: (state, action) => {
      const index = action.payload;
      if (
        state.currentItem &&
        Array.isArray(state.currentItem.bp_sugar_chart)
      ) {
        state.currentItem.bp_sugar_chart.splice(index, 1);
      }
    },
    setInitialDataInhospital_service_data: (state, action) => {
      state.hospital_service_data = action.payload;
    },
    calculateHospitalServiceTotals: (state) => {
      const { services, discount_total, advanced_paid } =
        state.hospital_service_data;

      // 1️⃣ Calculate gross total from all services
      const gross_total = services.reduce(
        (sum, srv) => sum + (srv.total || 0),
        0
      );

      // 2️⃣ Compute net total (after discount)
      const net_total = gross_total - Number(discount_total || 0);

      // 3️⃣ Calculate balance due
      const balance = Math.max(net_total - Number(advanced_paid || 0), 0);

      // 4️⃣ Set all derived fields
      state.hospital_service_data.gross_total = gross_total;
      state.hospital_service_data.net_total = net_total;
      state.hospital_service_data.balance = balance;
      state.hospital_service_data.total_paid = Number(advanced_paid || 0);
      state.hospital_service_data.total_due = balance;

      // 🔁 Sync with currentItem (if available)
      if (state.currentItem?.hospital_service_data) {
        state.currentItem.hospital_service_data = {
          ...state.hospital_service_data,
        };
      }
    },
    addServicesInsetInitialDataInhospital_service_data: (state, action) => {
      state.hospital_service_data.services.push(action.payload);
      if (state.currentItem?.hospital_service_data?.services) {
        state.currentItem.hospital_service_data.services.push(action.payload);
      }
      // Auto update totals
      ipdSlice.caseReducers.calculateHospitalServiceTotals(state);
    },
    deleteServicesInsetInitialDataInhospital_service_data: (state, action) => {
      const result = state.hospital_service_data.services.filter(
        (_, i) => i !== action.payload
      );
      state.hospital_service_data.services = result;
      if (state.currentItem?.hospital_service_data) {
        state.currentItem.hospital_service_data.services = result;
      }
      // Auto update totals
      ipdSlice.caseReducers.calculateHospitalServiceTotals(state);
    },
    handleChangeHospital_service_data: (state, action) => {
      const { name, value } = action.payload;
      state.hospital_service_data[name] = value;
      // Recalculate derived totals
      ipdSlice.caseReducers.calculateHospitalServiceTotals(state);
    },
    convertServicesIntoValidPayload: (state, action) => {
      state.hospital_service_data.services = action.payload;
    },
    setObjInSystematicandDailyExaminatio: (state, action) => {
      const { name, data } = action.payload;
      state.patchReqFormData[name].push(data);
    },
  },
  initialStateOverrides: {
    items: [], // Will store ipd list
    currentItem: null,
    formData: {
      sr_no: "",
      date: "",
      bed_data: "",
      doctor_data: "",
      patient_name: "",
      age: "",
      gender: "",
      address: "",
      mobile: "",
      datetime_admission: "",
      referred_by: "",
      date_of_refer: "",
    },
    patchReqFormData: {
      past_historys: [],
      daily_chief_complaints: [],
      general_examination: [],
      systemetic_examination: [],
      daily_examination: [],
      daily_given_treatment: [],
      given_medicine: [],
      payment_details: [],
      dd_note: "", // for discharge note,
      provisional_diagnosis: [],
      personal_H_O: [],
    },
    existingData: {
      past_historys: [],
      daily_chief_complaints: [],
      general_examination: [],
      systemetic_examination: [],
      daily_examination: [],
      daily_given_treatment: [],
      given_medicine: [],
      payment_details: [],
      dd_note: "", // or null
    },
    hospital_service_data: {
      gross_total: 0,
      advanced_paid: 0,
      discount_total: 0,
      net_total: 0,
      balance: 0,
      total_paid: 0,
      total_due: 0,
      is_settled: true,
      is_receive: 0,
      services: [],
      payment_history: [],
    },
  },
});

export const {
  setCurrentItem: setCurrentDoctor,
  clearCurrentItem: clearCurrentDoctor,
  clearErrors,
  updateFormField,
  resetFormData,
  updatePatchForm,
  removeFromPatchArray,
  setExistingData,
  updateOrAppendTreatment,
  removeTreatmentItem,
  updatePatchFormField,
  resetPatchReqFormData,
  setStatusIdle,
  setcurrentPatient,
} = ipdSlice.actions;

// Export selectors
export const selectAllIpd = (state) => state.ipd.items;
export const selectedPatient = (state) => state.ipd.currentItem;
export const selectIpdStatus = (state) => state.ipd.status;
export const selectIpdError = (state) => state.ipd.error;
export const existingData = (state) => state.ipd.existingData;

export default ipdSlice.reducer;
