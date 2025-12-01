// components/superadmin/certificate/expenditure/expenditureForm.jsx
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import BackBtn from "../../../BackBtn";
import {
  createExpenditureCertificate,
  updateExpenditureCertificate,
} from "../../../../models/super admin/expenditureCertificateSlice";
import useDoctorVM from "../../../../viewmodels/sub admin/useDoctorVM";

const ExpenditureForm = ({ certificate, mode = "create", onBack }) => {
  const dispatch = useDispatch();
  const { allDoctor } = useDoctorVM();

  const [form, setForm] = useState({
    sr_no: "",
    date: "",
    name: "",
    age: "",
    gender: "",
    suffering: "",
    needs: "",
    doctor_data: "",
  });

  useEffect(() => {
    if (mode === "edit" && certificate) {
      setForm({
        sr_no: certificate.sr_no || "",
        date: certificate.date || "",
        name: certificate.name || "",
        age: certificate.age?.toString() || "",
        gender: certificate.gender || "",
        suffering: certificate.suffering || "",
        needs: certificate.needs || "",
        doctor_data: certificate.doctor_data?.id?.toString() || "",
      });
    }
  }, [mode, certificate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      sr_no: form.sr_no,
      date: form.date,
      name: form.name,
      age: Number(form.age),
      gender: form.gender,
      suffering: form.suffering,
      needs: form.needs,
      doctor_data: Number(form.doctor_data),
    };

    try {
      mode === "create"
        ? await dispatch(createExpenditureCertificate(payload)).unwrap()
        : await dispatch(
            updateExpenditureCertificate({ id: certificate.id, data: payload })
          ).unwrap();
      alert("Expenditure certificate saved!");
      onBack();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-full mx-auto">
      <div className="mb-6">
        <BackBtn
          onBack={onBack}
          heading={
            mode === "create"
              ? "Add Expenditure Certificate"
              : "Edit Expenditure Certificate"
          }
        />
      </div>
      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white shadow-lg rounded-2xl p-6 border border-gray-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label>Sr No</label>
            <input
              type="text"
              required
              value={form.sr_no}
              onChange={(e) =>
                setForm((f) => ({ ...f, sr_no: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label>Date & Time</label>
            <input
              type="text"
              placeholder="30-11-2025 03:49 PM"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Patient Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Age</label>
            <input
              type="number"
              required
              value={form.age}
              onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Gender</label>
            <select
              required
              value={form.gender}
              onChange={(e) =>
                setForm((f) => ({ ...f, gender: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
          <div>
            <label>Suffering From</label>
            <input
              type="text"
              required
              value={form.suffering}
              onChange={(e) =>
                setForm((f) => ({ ...f, suffering: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div className="md:col-span-2">
            <label>Financial Needs</label>
            <textarea
              required
              rows={3}
              value={form.needs}
              onChange={(e) =>
                setForm((f) => ({ ...f, needs: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-2">
            <label>Doctor</label>
            <select
              required
              value={form.doctor_data}
              onChange={(e) =>
                setForm((f) => ({ ...f, doctor_data: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="">Select Doctor</option>
              {allDoctor.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.doctor_name} ({d.specialization_id.specialization_name})
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-4 mt-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg shadow-lg transition"
        >
          {mode === "create" ? "Save" : "Update"}
        </button>
      </form>
    </div>
  );
};

export default ExpenditureForm;
