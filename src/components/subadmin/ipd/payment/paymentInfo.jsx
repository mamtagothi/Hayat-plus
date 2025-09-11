import { IoMdArrowRoundBack } from "react-icons/io";
import { FaTrash } from "react-icons/fa";
import { deletePayment } from "../../../../models/sub admin/ipd slice/paymentSlice.js";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import AddPayment from "./addpayment.jsx";
import Loader from "../../../Loader.jsx";
import UpdateBilling from "./updateBilling.jsx";

function Payment({ onBack }) {
  const dispatch = useDispatch();
  const { changeStatus, currentPatient, patients } = useIpdVM();

  const patient = patients.find((p) => p.id === currentPatient?.id);

  const [paymentList, setPaymentList] = useState(
    patient?.payment_details?.payments || []
  );
  const [view, setView] = useState("info");

  useEffect(() => {
    setPaymentList(patient?.payment_details?.payments || []);
  }, [patient]);

  const onDeletePayment = async (id, index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this payment entry?"
    );
    if (confirmDelete) {
      const res = await dispatch(deletePayment({ id, index })).unwrap();
      if (res) {
        setPaymentList(paymentList.filter((p, i) => i !== index));
      }
    }
  };

  if (patient === null) return <Loader />;
  if (view === "add payment")
    return <AddPayment patient={patient} onBack={() => setView("info")} />;
  if (view === "billing") return <UpdateBilling onBack={() => setView("info")} />;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
        <button
          type="button"
          onClick={() => {
            onBack();
            changeStatus();
          }}
          className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">Payment Information</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Patient Information */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Patient Information</h3>
          <div className="space-y-2 text-sm md:text-base">
            <p>
              <span className="font-semibold">Name: </span>
              {patient.patient_name}
            </p>
            <p>
              <span className="font-semibold">Age: </span>
              {patient.age}
            </p>
            <p>
              <span className="font-semibold">Gender: </span>
              {patient.gender}
            </p>
            <p>
              <span className="font-semibold">Address: </span>
              {patient.address}
            </p>
            <p>
              <span className="font-semibold">Mobile: </span>
              {patient.mobile}
            </p>
            <p>
              <span className="font-semibold">Admission Date: </span>
              {patient.datetime_admission}
            </p>
            <p>
              <span className="font-semibold">Referred By: </span>
              {patient.referred_by}
            </p>
            <p>
              <span className="font-semibold">Referral Date: </span>
              {patient.date_of_refer}
            </p>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Payment Summary</h3>
          <div className="space-y-2 text-sm md:text-base">
            <p>
              <span className="font-semibold">Total Amount: </span>₹
              {patient.payment_details.total_amount}
            </p>
            <p>
              <span className="font-semibold">Discount: </span>₹
              {patient.payment_details.discount_applied}
            </p>
            <p>
              <span className="font-semibold">After Discount: </span>₹
              {patient.payment_details.total_after_discount}
            </p>
            <p>
              <span className="font-semibold">Total Paid: </span>₹
              {patient.payment_details.payments?.reduce(
                (acc, p) => acc + p.amount,
                0
              )}
            </p>
            <p>
              <span className="font-semibold">Total Unpaid: </span>₹
              {(patient.payment_details.total_amount -
                patient.payment_details.payments?.reduce(
                  (acc, p) => acc + p.amount,
                  0
                )) - patient.payment_details.discount_applied}
            </p>
            <p>
              <span className="font-semibold">Status: </span>
              <span
                className={`px-2 py-1 rounded text-white text-xs ${
                  patient.payment_details.payments?.reduce(
                    (acc, p) => acc + p.amount,
                    0
                  ) === patient.payment_details.total_amount
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              >
                {patient.payment_details.status
                  ? patient.payment_details.status
                  : "unpaid"}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-2xl shadow p-6 mt-6">
        <h3 className="text-lg font-semibold mb-4">Payment History</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-sm md:text-base">
                <th className="border p-2">Date & Time</th>
                <th className="border p-2">Amount</th>
                <th className="border p-2">Mode</th>
                <th className="border p-2">Remarks</th>
                <th className="border p-2">Staff</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {paymentList.length > 0 ? paymentList?.map((p, index) => (
                <tr key={p.payment_id} className="text-sm md:text-base">
                  <td className="border p-2">{p.payment_date_time}</td>
                  <td className="border p-2">₹{p.amount}</td>
                  <td className="border p-2">{p.payment_mode}</td>
                  <td className="border p-2">{p.remarks}</td>
                  <td className="border p-2">
                    {p.staff_data.staff_name} ({p.staff_data.department})
                  </td>
                  <td className="border p-2 text-center">
                    <button
                      onClick={() => onDeletePayment(patient.id, index)}
                      className="text-red-500 hover:text-red-700"
                      title="Delete Payment"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              )) :  <tr>
              <td colSpan="6" className="border p-4 text-center text-gray-500">
                No payment records found.
              </td>
            </tr>}
            </tbody>
          </table>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mt-6">
        <button
          onClick={() => {
            setView("add payment");
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
        >
          Add Payment
        </button>
        <button
          onClick={() =>  setView("billing")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
        >
          Update Total Amount
        </button>
      </div>
    </div>
  );
}

export default Payment;
