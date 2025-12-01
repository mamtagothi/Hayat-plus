// components/superadmin/certificate/death/deathForm.jsx
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import BackBtn from "../../../BackBtn";
import {
  createDeathCertificate,
  updateDeathCertificate,
} from "../../../../models/super admin/deathCertificateSlice.js";
import useDoctorVM from "../../../../viewmodels/sub admin/useDoctorVM";

const DeathForm = ({ certificate, mode = "create", onBack }) => {
  const dispatch = useDispatch();
  const { allDoctor } = useDoctorVM();

  const [form, setForm] = useState({
    sr_no: "",
    doctor_data: "",
    date: "",
    name: "",
    age: "",
    gender: "",
    address: "",
    admitted_datetime: "",
    expired_datetime: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Time formatting helpers
  const formatTime12 = (time24) => {
    if (!time24) return "";
    const [h, m] = time24.split(":");
    const hours = parseInt(h);
    const period = hours >= 12 ? "PM" : "AM";
    const displayH = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return `${displayH}:${m} ${period}`;
  };

  const parseTime12 = (time12) => {
    const match = time12.match(/(\d+):(\d+)\s(AM|PM)/i);
    if (!match) return "";
    let h = parseInt(match[1]);
    const m = match[2];
    const period = match[3].toUpperCase();
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    return `${h.toString().padStart(2, "0")}:${m}`;
  };

  useEffect(() => {
    if (mode === "edit" && certificate) {
      setForm({
        sr_no: certificate.sr_no || "",
        doctor_data: certificate.doctor_data?.id?.toString() || "",
        date: certificate.date || "",
        name: certificate.name || "",
        age: certificate.age?.toString() || "",
        gender: certificate.gender || "",
        address: certificate.address || "",
        admitted_datetime: certificate.admitted_datetime || "",
        expired_datetime: certificate.expired_datetime || "",
      });
    }
  }, [mode, certificate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      sr_no: form.sr_no,
      doctor_data: Number(form.doctor_data),
      date: form.date,
      name: form.name,
      age: Number(form.age),
      gender: form.gender,
      address: form.address,
      admitted_datetime: form.admitted_datetime,
      expired_datetime: form.expired_datetime,
    };

    try {
      if (mode === "create") {
        await dispatch(createDeathCertificate(payload)).unwrap();
        alert("Death certificate added successfully!");
      } else {
        await dispatch(
          updateDeathCertificate({ id: certificate.id, data: payload })
        ).unwrap();
        alert("Death certificate updated successfully!");
      }
      onBack();
    } catch (err) {
      alert("Error: " + (err.message || "Failed to save"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-full mx-auto">
      <div className="mb-6">
        <BackBtn
          onBack={onBack}
          heading={
            mode === "create"
              ? "Add Death Certificate"
              : "Edit Death Certificate"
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
              placeholder="28-11-2025 10:28 AM"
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
            <label>Address</label>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) =>
                setForm((f) => ({ ...f, address: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Admitted Date & Time</label>
            <input
              type="text"
              placeholder="28-11-2025 05:46 PM"
              required
              value={form.admitted_datetime}
              onChange={(e) =>
                setForm((f) => ({ ...f, admitted_datetime: e.target.value }))
              }
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
          <div>
            <label>Expired Date & Time</label>
            <input
              type="text"
              placeholder="30-11-2025 05:46 PM"
              required
              value={form.expired_datetime}
              onChange={(e) =>
                setForm((f) => ({ ...f, expired_datetime: e.target.value }))
              }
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
          disabled={isSubmitting}
          className={`w-full py-4 mt-6 rounded-xl text-white font-semibold text-lg transition ${
            isSubmitting
              ? "bg-gray-400"
              : "bg-blue-600 hover:bg-blue-700 shadow-lg"
          }`}
        >
          {isSubmitting ? "Saving..." : mode === "create" ? "Save" : "Update"}
        </button>
      </form>
    </div>
  );
};

export default DeathForm;
