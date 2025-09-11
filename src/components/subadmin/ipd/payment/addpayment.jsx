import { useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM.js";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";

function AddPayment({ onBack,  }) {
  const [formData, setFormData] = useState({
    amount: "",
    remarks: "",
    payment_mode: "",
    staff_data: "",
    payment_date_time: new Date().toISOString().slice(0, 16),
  });
  const [status, setStatus] = useState("");
  const { allStaff } = useStaffVM();
  const { changeStatus, currentPatient } = useIpdVM();

  const handleChange = (e) => {
    const convertToNmber = e.target.name === "amount" || e.target.name === "staff_data" ? Number(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: convertToNmber });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`https://hayatplus.pythonanywhere.com/ipd_update/${currentPatient?.id}/payment/`, {
      method: 'POST',
      headers: {
        "content-type" : "application/json"
      },
      body: JSON.stringify(formData),
    });
    console.log(res, "res data");
    if (res.ok) {
      onBack();
      changeStatus();
    }

    if(formData.remarks ===  "Final Payment" && status === "paid") {
    const res = await fetch(`https://hayatplus.pythonanywhere.com/ipd_update/${currentPatient?.id}/payment/`, {
      method: 'POST',
      headers: {
        "content-type" : "application/json"
      },
      body: JSON.stringify({status: "paid"}),
    });
    }
  };

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
        <button
          type="button"
          onClick={onBack}
          className="p-2 text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">Add New Payment</h2>
      </div>

      {/* Patient Info */}
      <div className="bg-white rounded-2xl shadow p-6 mt-6">
        <h3 className="text-lg font-semibold mb-4 text-blue-600">
          Patient Information
        </h3>
        <div className="space-y-2 text-sm md:text-base">
          <p>
            <span className="font-semibold">Patient Name: </span>
            {currentPatient.patient_name}
          </p>
          <p>
            <span className="font-semibold">Age: </span>
            {currentPatient.age}
          </p>
          <p>
            <span className="font-semibold">Gender: </span>
            {currentPatient.gender}
          </p>
          <p>
            <span className="font-semibold">Mobile: </span>
            {currentPatient.mobile}
          </p>
        </div>
      </div>

      {/* Payment Details */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-4 mt-6 space-y-3 text-sm"
      >
        <h3 className="text-base font-semibold mb-2 text-blue-600">
          Payment Details
        </h3>

        {/* Amount */}
        <input
          type="number"
          name="amount"
          placeholder="Enter Amount"
          value={formData.amount}
          onChange={handleChange}
          className="w-full border rounded-md p-2 focus:ring-1 focus:ring-blue-400 outline-none"
          required
        />

        {/* Remark */}
        <select
          name="remarks"
          value={formData.remarks}
          onChange={handleChange}
          className="w-full border rounded-md p-2 focus:ring-1 focus:ring-blue-400 outline-none"
          required
        >
          <option value="">Select Payment Remark</option>
          <option value="Advanced Payment 1">Advanced Payment 1</option>
          <option value="Advanced Payment 2">Advanced Payment 2</option>
          <option value="Advanced Payment 3">Advanced Payment 3</option>
          <option value="Advanced Payment 4">Advanced Payment 4</option>
          <option value="Refund Ajustment">Refund Ajustment</option>
          <option value="Final Payment">Final Payment</option>
        </select>

        {/* Mode */}
        <select
          name="payment_mode"
          value={formData.payment_mode}
          onChange={handleChange}
          className="w-full border rounded-md p-2 focus:ring-1 focus:ring-blue-400 outline-none"
          required
        >
          <option value="">Select Payment Mode</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="upi">UPI</option>
        </select>

        {/* Status */}
        <select
          name="status_data"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border rounded-md p-2 focus:ring-1 focus:ring-blue-400 outline-none"
          required
        >
          <option value="">Select Status</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>

        {/* Staff Member */}
        <select
          name="staff_data"
          value={formData.staff_data}
          onChange={handleChange}
          className={`w-full border rounded-md p-2 focus:ring-1 focus:ring-blue-400 outline-none ${
            !formData.staff ? "border-red-500" : ""
          }`}
          required
        >
          <option value="">Select Staff Member</option>
          {allStaff.map((s) => (
            <option key={s.id} value={s.id}>
              {s.staff_name} ({s.department})
            </option>
          ))}
        </select>

        {/* Submit Button */}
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

export default AddPayment;
