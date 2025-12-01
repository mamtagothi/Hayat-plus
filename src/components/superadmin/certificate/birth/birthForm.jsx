// components/superadmin/certificate/birth/birthForm.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import BackBtn from "../../../BackBtn";
import Loader from "../../../Loader";
import {
  createBirthCertificate,
  updateBirthCertificate,
} from "../../../../models/super admin/birthCertificateSlice";
import useDoctorVM from "../../../../viewmodels/sub admin/useDoctorVM";

const BirthForm = ({ certificate, mode = "create", onBack }) => {
  const dispatch = useDispatch();
  const doctorStatus = useSelector((state) => state.doctor?.status);
  const { allDoctor } = useDoctorVM();

  const [form, setForm] = useState({
    sr_no: "",
    doctor_data: "",
    date: "",
    name: "",
    gender: "",
    bod: "",
    bot: "",
    weight: "",
    mode: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  {
    /* Hidden state to hold 24-hour format for the input */
  }
  const [bot24, setBot24] = useState("");

  {
    /* Convert form.bot (12-hour) → 24-hour for input display */
  }
  useEffect(() => {
    if (form.bot) {
      const match = form.bot.match(/(\d+):(\d+)\s(AM|PM)/i);
      if (match) {
        let hours = parseInt(match[1]);
        const minutes = match[2];
        const period = match[3].toUpperCase();

        if (period === "PM" && hours !== 12) hours += 12;
        if (period === "AM" && hours === 12) hours = 0;

        setBot24(`${hours.toString().padStart(2, "0")}:${minutes}`);
      }
    } else {
      setBot24("");
    }
  }, [form.bot]);

  // Populate form in edit mode
  useEffect(() => {
    if (mode === "edit" && certificate) {
      setForm({
        sr_no: certificate.sr_no || "",
        doctor_data: certificate.doctor_data?.id?.toString() || "",
        date: certificate.date || "",
        name: certificate.name || "",
        gender: certificate.gender || "",
        bod: certificate.bod?.split(" ")[0] || "", // Extract date part
        bot: certificate.bot || "",
        weight: certificate.weight || "",
        mode: certificate.mode || "",
      });
    }
  }, [mode, certificate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    const payload = {
      sr_no: form.sr_no,
      doctor_data: Number(form.doctor_data),
      date: form.date,
      name: form.name,
      gender: form.gender,
      bod: form.bod,
      bot: form.bot,
      weight: form.weight,
      mode: form.mode,
    };

    try {
      if (mode === "create") {
        await dispatch(createBirthCertificate(payload)).unwrap();
        alert("Birth certificate added successfully!");
      } else {
        await dispatch(
          updateBirthCertificate({ id: certificate.id, data: payload })
        ).unwrap();
        alert("Birth certificate updated successfully!");
      }
      onBack();
    } catch (err) {
      alert("Error: " + (err.message || "Something went wrong"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (doctorStatus === "loading") return <Loader />;

  return (
    <div className="p-4 md:p-6 max-w-full mx-auto">
      <div className="mb-6">
        <BackBtn
          onBack={onBack}
          heading={
            mode === "create"
              ? "Add Birth Certificate"
              : "Edit Birth Certificate"
          }
        />
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white shadow-lg rounded-2xl p-6 border border-gray-100"
      >
        <div className="grid grid-cols-2 gap-4">
          {/* Sr No */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sr No
            </label>
            <input
              type="text"
              placeholder="e.g., Sr001"
              required
              value={form.sr_no}
              onChange={(e) => setForm({ ...form, sr_no: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Date & Time - Certificate Issue Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date & Time
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                required
                value={form.date.split(" ")[0] || ""}
                onChange={(e) => {
                  const datePart = e.target.value;
                  const currentTimePart =
                    form.date.includes("AM") || form.date.includes("PM")
                      ? form.date.split(" ").slice(1).join(" ")
                      : "10:00 AM";
                  setForm({ ...form, date: `${datePart} ${currentTimePart}` });
                }}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
              <input
                type="time"
                required
                value={
                  form.date.includes("AM") || form.date.includes("PM")
                    ? (() => {
                        const timeStr = form.date.split(" ").slice(1).join(" ");
                        const [time, period] = timeStr.split(" ");
                        const [h, m] = time.split(":");
                        const hours24 =
                          period === "PM" && h !== "12"
                            ? parseInt(h) + 12
                            : period === "AM" && h === "12"
                            ? "00"
                            : h.padStart(2, "0");
                        return `${hours24}:${m}`;
                      })()
                    : "10:00"
                }
                onChange={(e) => {
                  const time24 = e.target.value;
                  if (!time24) return;

                  const [hours, minutes] = time24.split(":");
                  const h = parseInt(hours);
                  const period = h >= 12 ? "PM" : "AM";
                  const displayHours = h === 0 ? 12 : h > 12 ? h - 12 : h;
                  const time12 = `${displayHours}:${minutes} ${period}`;

                  const currentDate =
                    form.date.split(" ")[0] ||
                    new Date().toISOString().split("T")[0];
                  setForm({ ...form, date: `${currentDate} ${time12}` });
                }}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>
          </div>

          {/* Mother / Patient Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mother / Patient Name
            </label>
            <input
              type="text"
              placeholder="e.g., Priya & Ketan Patel"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              required
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Birth Date (BOD) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Birth Date & Time (BOD)
            </label>
            <input
              type="date"
              required
              value={form.bod}
              onChange={(e) => setForm({ ...form, bod: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Birth Time (BOT) - Fixed & Beautiful */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Birth Time (BOT)
            </label>

            <input
              type="time"
              required
              value={bot24}
              onChange={(e) => {
                const time24 = e.target.value; // e.g., "14:30"
                if (!time24) {
                  setForm({ ...form, bot: "" });
                  setBot24("");
                  return;
                }

                const [hours, minutes] = time24.split(":");
                const h = parseInt(hours);
                const period = h >= 12 ? "PM" : "AM";
                const displayHours = h === 0 ? 12 : h > 12 ? h - 12 : h;

                const formatted12 = `${displayHours}:${minutes} ${period}`;
                setForm({ ...form, bot: formatted12 });
                setBot24(time24); // Keep input in sync
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Baby Weight */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Baby Weight
            </label>
            <input
              type="text"
              placeholder="e.g., 3.2 kg"
              required
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Mode of Delivery */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mode of Delivery
            </label>
            <input
              type="text"
              placeholder="e.g., Normal Delivery"
              required
              value={form.mode}
              onChange={(e) => setForm({ ...form, mode: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Doctor Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Doctor
            </label>
            <select
              required
              value={form.doctor_data}
              onChange={(e) =>
                setForm({ ...form, doctor_data: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Doctor</option>
              {allDoctor.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.doctor_name} ({doc.specialization_id.specialization_name}
                  )
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-4 mt-6 rounded-xl text-white font-semibold text-lg transition ${
            isSubmitting
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl"
          }`}
        >
          {isSubmitting ? "Saving..." : mode === "create" ? "Save" : "Update"}
        </button>
      </form>
    </div>
  );
};

export default BirthForm;
