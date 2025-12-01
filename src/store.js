import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./models/authSlice";
import doctorsReducer from "./models/doctorsSlice";
import opdReducer from "./models/sub admin/opdSlice";
import ipdReducer from "./models/sub admin/ipd slice/ipdSlice.js";
import bedReducer from "./models/sub admin/bedSlice";
import historyReducer from "./models/sub admin/pastHistorySlice";
import StaffReducer from "./models/sub admin/staffSlice";
import complaintReducer from "./models/sub admin/complaintSlice";
import medicineReducer from "./models/sub admin/medicineSlice";
import scalpReducer from "./models/sub admin/scalpSlice";
import doctorReducer from "./models/sub admin/doctorSlice";
import fcReducer from "./models/sub admin/fcSlice";
import personalHoReducer from "./models/sub admin/personalHo.js";
import diagnosisReducer from "./models/sub admin/diagnosisSlice.js";
import dailyRoundReducer from "./models/sub admin/dailyRoundSlice.js";
import investigationReducer from "./models/sub admin/ipd slice/investigationSlice.js";
import bpsugarReducer from "./models/sub admin/ipd slice/bpsugarSlice.js";
import hospitalServiceReducer from "./models/sub admin/ipd slice/hospitalServiceSlice.js";
import doctorSpecializationReducer from "./models/super admin/specializationSlice.js";
import dietSuggestionReducer from "./models/sub admin/dietSuggestionSlice.js";
import opinionReducer from "./models/sub admin/opinionSlice.js";
import labReducer from "./models/sub admin/labSlice.js";
import DischargeIpd from "./models/sub admin/ipd slice/dischargeSlice.js";
import ServiceReducer from "./models/sub admin/serviceSlice.js";
import StaffTransactionReducer from "./models/sub admin/staffTransactionSlice.js";
import AdReducer from "./models/sub admin/adSlice.js";
import BirthReducer from "./models/super admin/birthCertificateSlice.js";
import DeathReducer from "./models/super admin/deathCertificateSlice.js.js";
import ReferReducer from "./models/super admin/referCertificateSlice.js";
import MedicalReducer from "./models/super admin/medicalCertificateSlice.js";
import ExpenditureReducer from "./models/super admin/expenditureCertificateSlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorsReducer,
    opd: opdReducer,
    ipd: ipdReducer,
    bed: bedReducer,
    history: historyReducer,
    staff: StaffReducer,
    complaint: complaintReducer,
    medicine: medicineReducer,
    scalp: scalpReducer,
    doctor: doctorReducer,
    fc: fcReducer,
    personalHo: personalHoReducer,
    diagnosis: diagnosisReducer,
    DailyRound: dailyRoundReducer,
    investigation: investigationReducer,
    bpsugar: bpsugarReducer,
    hospitalService: hospitalServiceReducer,
    doctorSpecialization: doctorSpecializationReducer,
    dietSuggestion: dietSuggestionReducer,
    opinion: opinionReducer,
    lab: labReducer,
    discharge: DischargeIpd,
    service: ServiceReducer,
    staffTransaction: StaffTransactionReducer,
    ad: AdReducer,
    birthCertificate: BirthReducer,
    deathCertificate: DeathReducer,
    expenditureCertificate: ExpenditureReducer,
    medicalCertificate: MedicalReducer,
    referCertificate: ReferReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Optional: disables warning for non-serializable data
    }),
  devTools: process.env.NODE_ENV !== "production", // Enable Redux DevTools in development
});

export default store;
