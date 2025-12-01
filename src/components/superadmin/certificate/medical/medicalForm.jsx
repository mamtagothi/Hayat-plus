import { useDispatch } from "react-redux";
import useDoctorVM from "../../../../viewmodels/sub admin/useDoctorVM";
import { useEffect, useState } from "react";
import {
  createMedicalCertificate,
  updateMedicalCertificate,
} from "../../../../models/super admin/medicalCertificateSlice";
import BackBtn from "../../../BackBtn";

// components/superadmin/certificate/medical/medicalForm.jsx
const MedicalForm = ({ certificate, mode = "create", onBack }) => {
  const dispatch = useDispatch();
  const { allDoctor } = useDoctorVM();

  const [form, setForm] = useState({
    sr_no: "",
    date: "",
    name: "",
    age: "",
    gender: "",
    diagnosis: "",
    treatment_basis: "",
    treatment_from: "",
    treatment_to: "",
    rest_for: "",
    rest_from: "",
    rest_to: "",
    note: "",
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
        diagnosis: certificate.diagnosis || "",
        treatment_basis: certificate.treatment_basis || "",
        treatment_from: certificate.treatment_from || "",
        treatment_to: certificate.treatment_to || "",
        rest_for: certificate.rest_for || "",
        rest_from: certificate.rest_from || "",
        rest_to: certificate.rest_to || "",
        note: certificate.note || "",
        doctor_data: certificate.doctor_data?.id?.toString() || "",
      });
    }
  }, [mode, certificate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      age: Number(form.age),
      doctor_data: Number(form.doctor_data),
    };

    try {
      mode === "create"
        ? await dispatch(createMedicalCertificate(payload)).unwrap()
        : await dispatch(
            updateMedicalCertificate({ id: certificate.id, data: payload })
          ).unwrap();
      alert("Medical certificate saved!");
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
              ? "Add Medical Certificate"
              : "Edit Medical Certificate"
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
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Date & Time</label>
            <input
              type="text"
              placeholder="01-12-2025 02:29 PM"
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
          <div className="md:col-span-2">
            <label>Diagnosis</label>
            <textarea
              required
              rows={2}
              value={form.diagnosis}
              onChange={(e) =>
                setForm((f) => ({ ...f, diagnosis: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Treatment Basis</label>
            <input
              type="text"
              required
              value={form.treatment_basis}
              onChange={(e) =>
                setForm((f) => ({ ...f, treatment_basis: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Treatment From</label>
            <input
              type="text"
              placeholder="01-12-2025 02:29 PM"
              value={form.treatment_from}
              onChange={(e) =>
                setForm((f) => ({ ...f, treatment_from: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Treatment To</label>
            <input
              type="text"
              placeholder="01-12-2025 02:29 PM"
              value={form.treatment_to}
              onChange={(e) =>
                setForm((f) => ({ ...f, treatment_to: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Rest For</label>
            <input
              type="text"
              placeholder="6 days"
              value={form.rest_for}
              onChange={(e) =>
                setForm((f) => ({ ...f, rest_for: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Rest From</label>
            <input
              type="text"
              value={form.rest_from}
              onChange={(e) =>
                setForm((f) => ({ ...f, rest_from: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Rest To</label>
            <input
              type="text"
              value={form.rest_to}
              onChange={(e) =>
                setForm((f) => ({ ...f, rest_to: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div className="md:col-span-2">
            <label>Note</label>
            <textarea
              rows={4}
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className="w-full px-4 py-3 border rounded-lg"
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

export default MedicalForm;
