import React, { useState } from "react";
import { useSelector } from "react-redux";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import InputField from "../../../../components/subadmin/input.jsx";
import { MdDelete } from "react-icons/md";
import { FiChevronDown, FiChevronUp } from "react-icons/fi"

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


  const handleChange = (e) => {
    const { name, value } = e.target;
    const newValue = name === "paid_amount" ? Math.max(0, parseInt(value || 0)) : value;
    setForm({ ...form, [name]: newValue });
  };

  const handleAdd = () => {
    if (!form.staff_data || !form.paid_amount || !form.payment_mode || !form.payment_date_time) {
      alert("All fields are required.");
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
    // <div className="space-y-3">
    //   {/* Select Staff */}
    //   <div className="flex flex-col space-y-1">
    //     <label className="text-sm text-gray-600">Select Staff (Payment)</label>
    //     <select
    //       name="staff_data"
    //       value={form.staff_data}
    //       onChange={handleChange}
    //       className="border border-sky-200 rounded px-3 py-2 w-full"
    //     >
    //       <option value="">Select Staff</option>
    //       {allStaff.map((staff) => (
    //         <option key={staff.id} value={staff.id}>
    //           {staff.staff_name}
    //         </option>
    //       ))}
    //     </select>
    //   </div>

    //   {/* Amount Input */}
    //   <InputField
    //     type="number"
    //     name="paid_amount"
    //     value={form.paid_amount}
    //     onChange={handleChange}
    //     placeholder="Enter amount (e.g., 100)"
    //     min="0"
    //   />

    //   {/* Payment Mode */}
    //   <div className="flex flex-col space-y-1">
    //     <label className="text-sm text-gray-600">Payment Mode</label>
    //     <select
    //       name="payment_mode"
    //       value={form.payment_mode}
    //       onChange={handleChange}
    //       className="border border-sky-200 rounded px-3 py-2 w-full"
    //     >
    //       <option value="">Select Payment Mode</option>
    //       <option value="cash">Cash</option>
    //       <option value="online">Online</option>
    //       <option value="upi">UPI</option>
    //       <option value="bank_transfer">Bank Transfer</option>
    //     </select>
    //   </div>

    //   {/* Payment Date */}
    //   <InputField
    //     type="date"
    //     name="payment_date_time"
    //     value={form.payment_date_time}
    //     onChange={handleChange}
    //   />

    //   {/* Add Button */}
    //   <button
    //     onClick={handleAdd}
    //     className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-4 py-2 rounded"
    //   >
    //     Add Payment
    //   </button>

    //   {/* Recently Added Payments */}
    //   {patchReqFormData.payment_details?.length > 0 && (
    //     <div className="mt-5">
    //       <h4 className="font-semibold mb-2 text-green-700">Recently Added Payments:</h4>
    //       <div className="space-y-2">
    //         {patchReqFormData.payment_details.map((item, index) => {
    //           const staffObj = allStaff.find((s) => s.id === Number(item.staff_data));
    //           return (
    //             <div
    //               key={`new-${index}`}
    //               className="border border-green-300 bg-green-50 p-3 rounded flex justify-between items-start"
    //             >
    //               <div>
    //                 <div><strong>Staff:</strong> {staffObj?.staff_name || item.staff_data}</div>
    //                 <div><strong>Amount:</strong> ₹{item.paid_amount}</div>
    //                 <div><strong>Mode:</strong> {item.payment_mode}</div>
    //                 <div><strong>Date:</strong> {item.payment_date_time}</div>
    //               </div>
    //               <button
    //                 onClick={() => removeToArray(index, "payment_details")}
    //                 className="text-red-500 hover:text-red-700"
    //               >
    //                 <MdDelete size={20} />
    //               </button>
    //             </div>
    //           );
    //         })}
    //       </div>
    //     </div>
    //   )}

    //   {/* Existing Saved Payments */}
    //   {existingData.payment_details?.length > 0 && (
    //     <div className="mt-5">
    //       <h4 className="font-semibold mb-2 text-gray-700">Saved Payments:</h4>
    //       <div className="space-y-2">
    //         {existingData.payment_details.map((item, index) => (
    //           <div
    //             key={`saved-${index}`}
    //             className="border border-gray-200 bg-gray-50 p-3 rounded flex justify-between items-start"
    //           >
    //             <div>
    //               <div><strong>Staff:</strong> {item.staff_data?.staff_name}</div>
    //               <div><strong>Amount:</strong> ₹{item.paid_amount}</div>
    //               <div><strong>Mode:</strong> {item.payment_mode}</div>
    //               <div><strong>Date:</strong> {item.payment_date_time}</div>
    //             </div>
    //             {/* Optional delete for saved payments – only show if needed */}
    //             <button
    //             //   onClick={() => {
    //             //     const confirm = window.confirm("Are you sure to remove saved payment?");
    //             //     if (confirm) {
    //             //       removeFromArray("payment_details", index, true); // pass true if your VM handles saved data differently
    //             //     }
    //             //   }}
    //               className="text-red-500 hover:text-red-700 cursor-no-drop"
    //             >
    //               <MdDelete size={20} />
    //             </button>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   )}
    // </div>

    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-6 space-y-6">
  {/* Section Heading */}
  <h3 className="text-2xl font-bold text-blue-700 border-b pb-2">Payment Details</h3>

  {/* Input Fields */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
    {/* Staff Select */}
    <div>
      <label className="text-sm font-medium text-gray-700 block mb-1">Select Staff (Payment)</label>
      <select
        name="staff_data"
        value={form.staff_data}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 transition"
      >
        <option value="">Select Staff</option>
        {allStaff.map((staff) => (
          <option key={staff.id} value={staff.id}>
            {staff.staff_name}
          </option>
        ))}
      </select>
    </div>

    {/* Paid Amount */}
    <div>
      <label className="text-sm font-medium text-gray-700 block mb-1">Amount Paid</label>
      <InputField
        type="number"
        name="paid_amount"
        value={form.paid_amount}
        onChange={handleChange}
        placeholder="e.g. 100"
        min="0"
        className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 transition"
      />
    </div>

    {/* Payment Mode */}
    <div>
      <label className="text-sm font-medium text-gray-700 block mb-1">Payment Mode</label>
      <select
        name="payment_mode"
        value={form.payment_mode}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 transition"
      >
        <option value="">Select Payment Mode</option>
        <option value="cash">Cash</option>
        <option value="online">Online</option>
        <option value="upi">UPI</option>
        <option value="bank_transfer">Bank Transfer</option>
      </select>
    </div>

    {/* Payment Date */}
    <div>
      <label className="text-sm font-medium text-gray-700 block mb-1">Payment Date</label>
      <InputField
        type="date"
        name="payment_date_time"
        value={form.payment_date_time}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700 transition"
      />
    </div>
  </div>

  {/* Add Button */}
  <div className="flex justify-end">
    <button
      onClick={handleAdd}
      type="button"
      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-xl transition"
    >
      Add Payment
    </button>
  </div>

  {/* Recently Added Payments */}
  {patchReqFormData.payment_details?.length > 0 && (
    <div>
      <h4 className="text-lg font-semibold text-green-700 mb-3">To Be Submitted:</h4>
      <div className="space-y-3">
        {patchReqFormData.payment_details.map((item, index) => {
          const staffObj = allStaff.find((s) => s.id === Number(item.staff_data));
          return (
            <div
              key={`new-${index}`}
              className="border border-green-300 bg-green-50 p-4 rounded-xl flex justify-between items-start hover:bg-green-100 transition"
            >
              <div className="text-sm text-gray-800">
                <div><strong>Staff:</strong> {staffObj?.staff_name || item.staff_data}</div>
                <div><strong>Amount:</strong> ₹{item.paid_amount}</div>
                <div><strong>Mode:</strong> {item.payment_mode}</div>
                <div><strong>Date:</strong> {item.payment_date_time}</div>
              </div>
              <button
                onClick={() => removeToArray(index, "payment_details")}
                className="text-red-500 hover:text-red-700 transition"
              >
                <MdDelete size={20} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  )}

  {/* Previously Saved Payments (Collapsible) */}
  {existingData.payment_details?.length > 0 && (
    <div>
      <button
        onClick={() => setShowSavedPayments((prev) => !prev)}
        type="button"
        className="flex items-center justify-between w-full text-left font-semibold text-gray-800 text-lg mb-3 focus:outline-none"
      >
        <span>Previously Submitted Payments</span>
        {showSavedPayments ? (
          <FiChevronUp className="text-xl" />
        ) : (
          <FiChevronDown className="text-xl" />
        )}
      </button>

      {showSavedPayments && (
        <div className="space-y-3">
          {existingData.payment_details.map((item, index) => (
            <div
              key={`saved-${index}`}
              className="border border-gray-200 bg-gray-50 p-4 rounded-xl flex justify-between items-start hover:bg-gray-100 transition"
            >
              <div className="text-sm text-gray-800">
                <div><strong>Staff:</strong> {item.staff_data?.staff_name}</div>
                <div><strong>Amount:</strong> ₹{item.paid_amount}</div>
                <div><strong>Mode:</strong> {item.payment_mode}</div>
                <div><strong>Date:</strong> {item.payment_date_time}</div>
              </div>
              <button className="text-red-400 cursor-no-drop">
                <MdDelete size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )}
</div>
  );
}

export default Payments;
