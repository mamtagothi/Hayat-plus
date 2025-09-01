import React, { useState } from "react";
import { useSelector } from "react-redux";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import InputField from "../../../../components/subadmin/input.jsx";
import { MdDelete } from "react-icons/md";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

function Payments() {
  const [form, setForm] = useState({
    staff_data: "",
    paid_amount: "",
    payment_mode: "",
    payment_date_time: "",
  });

  const { patchReqFormData, existingData } = useSelector((state) => state.ipd);
  const { addToArray, removeToArray } = useIpdVM();
  const { allStaff } = useStaffVM();
  const [showSavedPayments, setShowSavedPayments] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newValue =
      name === "paid_amount" ? Math.max(0, parseInt(value || 0)) : value;
    setForm({ ...form, [name]: newValue });
  };

  const handleAdd = () => {
    if (
      !form.staff_data ||
      !form.paid_amount ||
      !form.payment_mode ||
      !form.payment_date_time
    ) {
      setError("Please fill all the fields correctly before adding.");

      setTimeout(() => {
        setError("");
      }, 2000);
      return;
    }

    const payload = {
      staff_data: Number(form.staff_data),
      paid_amount: Number(form.paid_amount),
      payment_mode: form.payment_mode,
      payment_date_time: form.payment_date_time,
    };

    addToArray(payload, "payment_details");

    setForm({
      staff_data: "",
      paid_amount: "",
      payment_mode: "",
      payment_date_time: "",
    });
  };

  return (
    <>
      {/* Section Heading */}
      <h3 className="font-semibold mb-1 ">Payment Details</h3>
      <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
        {/* Input Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
          {/* Staff Select */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Staff
            </label>
            <select
              name="staff_data"
              value={form.staff_data}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
            >
              <option value="">Select</option>
              {allStaff.map((staff) => (
                <option key={staff.id} value={staff.id}>
                  {staff.staff_name}
                </option>
              ))}
            </select>
          </div>

          {/* Amount Paid */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Amount
            </label>
            <InputField
              type="number"
              name="paid_amount"
              value={form.paid_amount}
              onChange={handleChange}
              placeholder="e.g. 100"
              min="0"
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
            />
          </div>

          {/* Payment Mode */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Mode
            </label>
            <select
              name="payment_mode"
              value={form.payment_mode}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
            >
              <option value="">Select</option>
              <option value="cash">Cash</option>
              <option value="online">Online</option>
              <option value="upi">UPI</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
          </div>

          {/* Payment Date */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Date
            </label>
            <InputField
              type="date"
              name="payment_date_time"
              value={form.payment_date_time}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 transition"
            />
          </div>

          {/* Add Button */}
          <div className="flex items-end">
            <button
              onClick={handleAdd}
              type="button"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
            >
              Add Payment
            </button>
          </div>
        </div>

        {error && (
          <p className="text-red-600 font-medium text-xs mb-2">{error}</p>
        )}

        {/* Recently Added Payments */}
        {patchReqFormData.payment_details?.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-green-700 mb-2">
              To Be Submitted:
            </h4>
            <div className="space-y-2">
              {patchReqFormData.payment_details.map((item, index) => {
                const staffObj = allStaff.find(
                  (s) => s.id === Number(item.staff_data)
                );
                return (
                  <div
                    key={`new-${index}`}
                    className="border border-green-300 bg-green-50 p-3 rounded-lg flex justify-between items-center hover:bg-green-100 transition"
                  >
                    <div className="text-xs text-gray-800 space-y-0.5">
                      <div>
                        <strong>Staff:</strong>{" "}
                        {staffObj?.staff_name || item.staff_data}
                      </div>
                      <div>
                        <strong>Amount:</strong> ₹{item.paid_amount}
                      </div>
                      <div>
                        <strong>Mode:</strong> {item.payment_mode}
                      </div>
                      <div>
                        <strong>Date:</strong> {item.payment_date_time}
                      </div>
                    </div>
                    <button
                      onClick={() => removeToArray(index, "payment_details")}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <MdDelete size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Previously Saved Payments (Collapsible) */}
        {existingData.payment_details?.length > 0 && (
          <div className="mt-3">
            <button
              onClick={() => setShowSavedPayments((prev) => !prev)}
              type="button"
              className="flex items-center justify-between w-full text-left font-semibold text-sm text-gray-800 mb-2 focus:outline-none"
            >
              <span>Previously Submitted Payments</span>
              {showSavedPayments ? (
                <FiChevronUp className="text-lg" />
              ) : (
                <FiChevronDown className="text-lg" />
              )}
            </button>

            {showSavedPayments && (
              <div className="space-y-1.5">
                {existingData.payment_details.map((item, index) => (
                  <div
                    key={`saved-${index}`}
                    className="border border-gray-200 bg-gray-50 px-2 py-1.5 rounded-md flex items-center justify-between hover:bg-gray-100 transition"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-1 text-[11px] text-gray-700 leading-tight">
                      <div>
                        <span className="font-medium">Staff:</span>{" "}
                        {item?.staff_data?.staff_name || "—"}
                      </div>
                      <div>
                        <span className="font-medium">Amount:</span> ₹
                        {item?.paid_amount ?? "—"}
                      </div>
                      <div>
                        <span className="font-medium">Mode:</span>{" "}
                        {item?.payment_mode?.replace("_", " ") || "—"}
                      </div>
                      <div>
                        <span className="font-medium">Date:</span>{" "}
                        {item?.payment_date_time || "—"}
                      </div>
                    </div>

                    <button className="ml-2 shrink-0 text-red-400 cursor-no-drop">
                      <MdDelete size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default Payments;
