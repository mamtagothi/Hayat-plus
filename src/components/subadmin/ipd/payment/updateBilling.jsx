import React, { useState, useEffect, useMemo } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";

function UpdateBilling({ onBack }) {
  const { changeStatus, currentPatient } = useIpdVM();

  // keep only editable fields in local state
  const [formData, setFormData] = useState({
    total_amount: 0,
    discount_applied: 0,
  });

  // initialize when currentPatient arrives (prevents stale/undefined initial values)
  useEffect(() => {
    const pd = currentPatient?.payment_details ?? {};
    setFormData({
      total_amount: Number(pd.total_amount ?? 0),
      discount_applied: Number(pd.discount_applied ?? 0),
    });
  }, [currentPatient]);

  // payments array (safe default)
  const payments = useMemo(
    () => currentPatient?.payment_details?.payments ?? [],
    [currentPatient]
  );

  // compute totals from payments (correct reduce usage)
  const totalPaid = useMemo(
    () =>
      payments.reduce((acc, p) => {
        return acc + Number(p?.amount ?? 0);
      }, 0),
    [payments]
  );

  // derived values based on the editable fields + computed totalPaid
  const totalAfterDiscount = useMemo(
    () => Number(formData.total_amount) - Number(formData.discount_applied),
    [formData.total_amount, formData.discount_applied]
  );

  const totalUnpaid = useMemo(
    () => totalAfterDiscount - totalPaid,
    [totalAfterDiscount, totalPaid]
  );

  // treat as paid when unpaid is <= 0 (covers exact or overpayment)
  const status = useMemo(
    () => (totalUnpaid <= 0 ? "paid" : "unpaid"),
    [totalUnpaid]
  );

  const handleChange = (e) => {
    const name = e.target.name;
    const value =
      name === "total_amount" || name === "discount_applied"
        ? Number(e.target.value)
        : e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // build payload with computed fields (server will get consistent values)
    const payload = {
      total_amount: Number(formData.total_amount),
      discount_applied: Number(formData.discount_applied),
      total_after_discount: Number(totalAfterDiscount),
      total_paid: Number(totalPaid),
      total_unpaid: Number(totalUnpaid),
      status,
    };

    const res = await fetch(
      `https://hayatplus.pythonanywhere.com/ipd_update/${currentPatient?.id}/payment/`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    if (res.ok) {
      changeStatus();
      onBack();
    } else {
      console.error("Failed to update payment", await res.text());
    }
  };

  // (optional) show computed summary so you can verify calculations
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
        <button
          type="button"
          onClick={onBack}
          className="p-2 text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">
          Update Billing Details
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mt-6">
        <h3 className="text-lg font-semibold mb-4 text-blue-600">
          Patient Information
        </h3>
        <div className="space-y-2 text-sm md:text-base">
          <p>
            <span className="font-semibold">Patient Name: </span>
            {currentPatient?.patient_name}
          </p>
          <p>
            <span className="font-semibold">Age: </span>
            {currentPatient?.age}
          </p>
          <p>
            <span className="font-semibold">Gender: </span>
            {currentPatient?.gender}
          </p>
          <p>
            <span className="font-semibold">Mobile: </span>
            {currentPatient?.mobile}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-4 mt-6 space-y-3 text-sm"
      >
        <h3 className="text-base font-semibold mb-2 text-blue-600">
          Update Billing Details
        </h3>

        <input
          type="number"
          name="total_amount"
          placeholder="Enter Amount"
          value={formData.total_amount}
          onChange={handleChange}
          className="w-full border rounded-md p-2 focus:ring-1 focus:ring-blue-400 outline-none"
          required
        />

        <input
          type="number"
          name="discount_applied"
          placeholder="Enter Discount"
          value={formData.discount_applied}
          onChange={handleChange}
          className="w-full border rounded-md p-2 focus:ring-1 focus:ring-blue-400 outline-none"
          required
        />

        {/* Quick summary row */}
        <div className="flex flex-wrap gap-2 text-xs md:text-sm mt-3">
          <div className="flex-1 bg-green-100 text-green-800 rounded-lg px-3 py-2">
            <div>Total Paid</div>
            <div className="font-semibold">{totalPaid}</div>
          </div>
          <div className="flex-1 bg-blue-100 text-blue-800 rounded-lg px-3 py-2">
            <div>After Discount</div>
            <div className="font-semibold">{totalAfterDiscount}</div>
          </div>
          <div className="flex-1 bg-yellow-100 text-yellow-800 rounded-lg px-3 py-2">
            <div>Total Unpaid</div>
            <div className="font-semibold">{totalUnpaid}</div>
          </div>
          <div
            className={`flex-1 px-3 py-2 rounded-lg font-semibold ${
              status === "paid"
                ? "bg-emerald-100 text-emerald-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            <div>Status</div>
            <div>{status}</div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white rounded-md py-2 font-medium hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default UpdateBilling;
