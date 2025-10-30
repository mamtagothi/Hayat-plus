import React, { useState, useEffect } from "react";
import BackBtn from "../../BackBtn";
import { useDispatch } from "react-redux";
import { updateStaff } from "../../../models/sub admin/staffSlice.js";
import useStaffVM from "../../../viewmodels/sub admin/useStaffVM";
import {useDebouncedCallback} from "../../../utils/debounce.js";

const AddStaffPayment = ({ onBack, staff }) => {
  const [year] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(
    new Date().toLocaleString("default", { month: "long" })
  );
  const [presentDays, setPresentDays] = useState(30);
  const [halfDays, setHalfDays] = useState(0);
  halfDays;
  const [lateDays, setLateDays] = useState(0);
  const [overtimeDays, setOvertimeDays] = useState(0);
  const [paidLeaves, setPaidLeaves] = useState(0);
  const [advanceAmount, setAdvanceAmount] = useState(0);
  const [savings, setSavings] = useState(0);
  const [otherAdjustments, setOtherAdjustments] = useState(0);
  const [remarks, setRemarks] = useState("");
  const [paymentMode, setPaymentMode] = useState("Bank Transfer");
  const [paymentDate, setPaymentDate] = useState("2025-10-24");
  const [amountPaid, setAmountPaid] = useState(0);
  const dispatch = useDispatch();
  const {changeStatus} = useStaffVM();

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dailyRate = staff.base_monthly_salary / 30;
  const absentDays = 30 - presentDays;
  const halfDayDeduction = (halfDays + lateDays) * (dailyRate / 2);
  const overtimeAddition = overtimeDays * dailyRate;
  const paidLeaveAdjustment = Math.max(0, absentDays - paidLeaves) * dailyRate;
  const financialDeduction = advanceAmount + savings + otherAdjustments;
  const calculatedEarnings =
    staff.base_monthly_salary -
    halfDayDeduction -
    paidLeaveAdjustment +
    overtimeAddition;
  const netPayable = calculatedEarnings - financialDeduction;
  const calculatedAmountPaid = netPayable;

  useEffect(() => {
    setAmountPaid(calculatedAmountPaid);
  }, [calculatedAmountPaid]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      year,
      month,
      remarks: remarks || null,
      savings: Number(savings) || 0.0,
      record_id: null,
      attendance: {
        half_days: Number(halfDays) || 0,
        late_days: Number(lateDays) || 0,
        absent_days: 0, // add your own logic if needed
        paid_leaves: Number(paidLeaves) || 0,
        present_days: Number(presentDays) || 0,
        overtime_days: Number(overtimeDays) || 0,
      },
      daily_rate: 1666.6666666666667, // replace with your actual calculated value if needed
      amount_paid: Number(amountPaid) || 0.0,
      net_payable: Number(amountPaid) || 0.0,
      payment_date: paymentDate,
      payment_mode: paymentMode,
      advance_given: Number(advanceAmount) > 0,
      advance_amount: Number(advanceAmount) || 0.0,
      payment_status: "PAID", // or derive dynamically
      other_adjustments: Number(otherAdjustments) || 0.0,
      calculated_earnings: Number(amountPaid) || 0.0,
    };

    const res = await dispatch(
      updateStaff({ id: staff.id, data: { salary_detail: [data] } })
    );

    if (res.payload.status === "success") {
      onBack();
    changeStatus();
    }
  };

  const debounceSubmit = useDebouncedCallback(handleSubmit, 1000);

  return (
    <div className="container mx-auto p-4 max-w-full">
      {/* <h2 className="text-2xl font-bold mb-4"></h2> */}
      <BackBtn onBack={onBack} heading="Add Staff Payment" />
      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-2">Staff Information</h3>
        <div className="space-y-2">
          <p>
            <strong>{staff.staff_name}</strong>
          </p>
          <p>Department: {staff.department}</p>
          <p>Mobile: {staff.mobile_no}</p>
          <p>Email: {staff.email}</p>
          <p>Monthly Salary: ₹{staff.base_monthly_salary.toFixed(2)}</p>
          <p>Work Timings: {staff.work_timings}</p>
          <p>Joined: {new Date(staff.date_of_joining).toLocaleDateString()}</p>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium">Year</label>
            <input
              type="text"
              value={year}
              readOnly
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Month</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            >
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <h3 className="text-lg font-semibold mt-4">Attendance Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">
                Present Days (P)
              </label>
              <input
                type="number"
                value={presentDays}
                onChange={(e) =>
                  setPresentDays(Math.min(30, Math.max(0, e.target.value)))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
                max="30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">
                Absent Days (A)
              </label>
              <input
                type="number"
                value={absentDays}
                readOnly
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Half Days (H)</label>
              <input
                type="number"
                value={halfDays}
                onChange={(e) => setHalfDays(Math.max(0, e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Late Days (L)</label>
              <input
                type="number"
                value={lateDays}
                onChange={(e) => setLateDays(Math.max(0, e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Overtime Days</label>
              <input
                type="number"
                value={overtimeDays}
                onChange={(e) => setOvertimeDays(Math.max(0, e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Paid Leaves</label>
              <input
                type="number"
                value={paidLeaves}
                onChange={(e) => setPaidLeaves(Math.max(0, e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
          </div>

          <h3 className="text-lg font-semibold mt-4">Financial Adjustments</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">
                Advance Amount (AD)
              </label>
              <input
                type="number"
                value={advanceAmount}
                onChange={(e) => setAdvanceAmount(Math.max(0, e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Savings (SV)</label>
              <input
                type="number"
                value={savings}
                onChange={(e) => setSavings(Math.max(0, e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium">
                Other Adjustments
              </label>
              <input
                type="number"
                value={otherAdjustments}
                onChange={(e) =>
                  setOtherAdjustments(Math.max(0, e.target.value))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Remarks</label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <h3 className="text-lg font-semibold mt-4">Payment Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Payment Mode</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              >
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium">Payment Date</label>
              <input
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium">Amount Paid</label>
              <input
                type="number"
                value={amountPaid}
                onChange={(e) => setAmountPaid(Math.max(0, e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                min="0"
              />
            </div>
          </div>

          <h3 className="text-lg font-semibold mt-4">Calculations</h3>
          <div className="space-y-2">
            <p>Daily Rate (SD): ₹{dailyRate.toFixed(2)}</p>
            <p>Calculated Earnings (E): ₹{calculatedEarnings.toFixed(2)}</p>
            <p>Net Payable (To Pay): ₹{netPayable.toFixed(2)}</p>
          </div>

          <button
            onClick={debounceSubmit}
            className="mt-4 w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
          >
            Add Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddStaffPayment;
