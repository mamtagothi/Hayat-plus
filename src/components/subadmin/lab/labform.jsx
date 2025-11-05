// import { useOpdViewModel } from "../../../viewmodels/sub admin/useOpdVM";

// function LabForm({onBack}) {

//     const { services } = useOpdViewModel();

//     console.log(services, "this is the data of service");

//   return (
//     <>
//       <h1 onClick={onBack}>hello world</h1>
//     </>
//   );
// }

// export default LabForm;

// src/components/subadmin/lab/LabForm.jsx
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { AiOutlinePlus, AiOutlineDelete } from "react-icons/ai";
import { useOpdViewModel } from "../../../viewmodels/sub admin/useOpdVM";
import useLabVM from "../../../viewmodels/sub admin/useLabsVM.js";
import BackBtn from "../../BackBtn.jsx";

const LabForm = ({ lab = null, onBack, onSuccess }) => {
  const { services } = useOpdViewModel();
  const { createLabData } = useLabVM();

  // ---------- Form State ----------
  const [form, setForm] = useState({
    sr_no: "",
    name: "",
    age: "",
    gender: "",
    address: "",
    mobile_no: "",
    payment_mode: "Cash",
    paid_amount: "",
    service_data: [], // array of { service_id, service_name, service_price }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // ---------- Load existing lab (edit mode) ----------
  useEffect(() => {
    if (lab) {
      setForm({
        sr_no: lab.sr_no || "",
        name: lab.name || "",
        age: lab.age?.toString() || "",
        gender: lab.gender || "",
        address: lab.address || "",
        mobile_no: lab.mobile_no?.toString() || "",
        payment_mode: lab.payment_mode || "Cash",
        paid_amount: lab.paid_amount || "",
        service_data:
          lab.service_data?.map((s) => {
            const svc = services.find((sv) => sv.id === s.id);
            return {
              service_id: s.id,
              service_name: svc?.service_name || s.service_name,
              service_price: svc?.service_price || s.service_price,
            };
          }) || [],
      });
    }
  }, [lab, services]);

  // ---------- Helpers ----------
  const total = form.service_data.reduce(
    (sum, s) => sum + Number(s.service_price || 0),
    0
  );
  const unpaid = total - Number(form.paid_amount || 0);

  const handleServiceAdd = (svc) => {
    if (form.service_data.some((s) => s.service_id === svc.id)) return;
    setForm((f) => ({
      ...f,
      service_data: [
        ...f.service_data,
        {
          service_id: svc.id,
          service_name: svc.service_name,
          service_price: svc.service_price,
        },
      ],
    }));
  };

  const handleServiceRemove = (id) => {
    setForm((f) => ({
      ...f,
      service_data: f.service_data.filter((s) => s.service_id !== id),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const payload = {
      sr_no: form.sr_no,
      name: form.name,
      age: Number(form.age),
      gender: form.gender,
      address: form.address,
      mobile_no: form.mobile_no ? Number(form.mobile_no) : null,
      payment_mode: form.payment_mode,
      paid_amount: form.paid_amount
        ? Number(form.paid_amount).toFixed(2)
        : null,
      unpaid_amount: unpaid > 0 ? unpaid.toFixed(2) : "0.00",
      total_amount: total.toFixed(2),
      lab_investigation_fees: total.toFixed(2),
      is_received: 1,
      service_data: form.service_data.map((s) => s.service_id),
      date_time: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
    };

    try {
      await createLabData(payload);
      onSuccess?.();
      onBack();
    } catch (err) {
      alert("Failed to save. Check console.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-full mx-auto">
      {/* Header */}
      <div className="mb-6">
        <BackBtn onBack={onBack} heading="Add Lab" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white shadow-md rounded-xl p-6 border border-gray-100"
      >
        {/* Basic Info */}
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
            Patient Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Sr No"
              value={form.sr_no}
              onChange={(v) => setForm((f) => ({ ...f, sr_no: v }))}
            />
            <Input
              label="Patient Name"
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            />
            <Input
              label="Age"
              type="number"
              value={form.age}
              onChange={(v) => setForm((f) => ({ ...f, age: v }))}
            />
            <Select
              label="Gender"
              value={form.gender}
              onChange={(v) => setForm((f) => ({ ...f, gender: v }))}
              options={[
                { value: "", label: "Select Gender" },
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
                { value: "Other", label: "Other" },
              ]}
            />
            <Input
              label="Mobile"
              type="tel"
              value={form.mobile_no}
              onChange={(v) => setForm((f) => ({ ...f, mobile_no: v }))}
            />
            <Input
              label="Address"
              value={form.address}
              onChange={(v) => setForm((f) => ({ ...f, address: v }))}
            />
          </div>
        </section>

        {/* Services */}
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
            Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Add Service
              </label>
              <select
                onChange={(e) => {
                  const svc = services.find(
                    (s) => s.id === Number(e.target.value)
                  );
                  if (svc) handleServiceAdd(svc);
                  e.target.value = "";
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              >
                <option value="">Select Service...</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.service_name} - ₹{s.service_price}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Selected Services List */}
          {form.service_data.length > 0 && (
            <div className="mt-4 space-y-2">
              {form.service_data.map((s) => (
                <div
                  key={s.service_id}
                  className="flex items-center justify-between bg-blue-50 px-4 py-2 rounded-lg border border-blue-200 hover:shadow-sm transition"
                >
                  <span className="font-medium text-gray-800">
                    {s.service_name}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-green-700 font-semibold">
                      ₹{s.service_price}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleServiceRemove(s.service_id)}
                      className="text-red-600 hover:text-red-800 transition"
                      title="Remove service"
                    >
                      <AiOutlineDelete className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Payment */}
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
            Payment Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Select
              label="Payment Method"
              value={form.payment_mode}
              onChange={(v) => setForm((f) => ({ ...f, payment_mode: v }))}
              options={[
                { value: "Cash", label: "Cash" },
                { value: "UPI", label: "UPI" },
                { value: "Card", label: "Card" },
              ]}
            />
            <Input
              label="Paid Amount"
              type="number"
              step="0.01"
              value={form.paid_amount}
              onChange={(v) => setForm((f) => ({ ...f, paid_amount: v }))}
            />
          </div>

          <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm mt-4 border border-gray-200">
            <div className="flex justify-between">
              <span>Total Amount:</span>
              <span className="font-bold">₹{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-red-600">
              <span>Unpaid Amount:</span>
              <span className="font-bold">
                ₹{unpaid > 0 ? unpaid.toFixed(2) : "0.00"}
              </span>
            </div>
          </div>
        </section>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting || total === 0}
            className={`w-full py-3 px-4 rounded-md text-white font-medium transition duration-200 ${
              isSubmitting || total === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md"
            }`}
          >
            {isSubmitting ? "Saving..." : lab ? "Update Lab" : "+ Add Lab"}
          </button>
        </div>
      </form>
    </div>
  );
};

// Reusable Input
const Input = ({ label, type = "text", value, onChange, ...rest }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      {...rest}
    />
  </div>
);

// Reusable Select
const Select = ({ label, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

export default LabForm;
