import React, { useState, useEffect } from "react";
import BackBtn from "../../BackBtn";
import { useDispatch } from "react-redux";
import { updateStaff } from "../../../models/sub admin/staffSlice.js";
import useStaffVM from "../../../viewmodels/sub admin/useStaffVM";
import { useDebouncedCallback } from "../../../utils/debounce.js";
import API_ENDPOINTS from "../../../api/apiConfig.js";

const AddStaffPayment = ({ onBack, staff, payment = null, index = null }) => {
  const isEditMode = !!payment;

  // Initialize state from payment if editing
  const [year] = useState(payment?.year || new Date().getFullYear());
  const [month, setMonth] = useState(
    payment?.month || new Date().toLocaleString("default", { month: "long" })
  );
  const [presentDays, setPresentDays] = useState(
    payment?.attendance?.present_days || 30
  );
  const [halfDays, setHalfDays] = useState(payment?.attendance?.half_days || 0);
  const [lateDays, setLateDays] = useState(payment?.attendance?.late_days || 0);
  const [overtimeDays, setOvertimeDays] = useState(
    payment?.attendance?.overtime_days || 0
  );
  const [paidLeaves, setPaidLeaves] = useState(
    payment?.attendance?.paid_leaves || 0
  );
  const [advanceAmount, setAdvanceAmount] = useState(
    payment?.advance_amount || 0
  );
  const [savings, setSavings] = useState(payment?.savings || 0);
  const [otherAdjustments, setOtherAdjustments] = useState(
    payment?.other_adjustments || 0
  );
  const [remarks, setRemarks] = useState(payment?.remarks || "");
  const [paymentMode, setPaymentMode] = useState(
    payment?.payment_mode || "Bank Transfer"
  );
  const [paymentDate, setPaymentDate] = useState(
    payment?.payment_date || new Date().toISOString().split("T")[0]
  );
  const [amountPaid, setAmountPaid] = useState(payment?.amount_paid || 0);

  const dispatch = useDispatch();
  const { changeStatus } = useStaffVM();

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
  const financialDeduction =
    Number(advanceAmount) + Number(savings) + Number(otherAdjustments);
  const calculatedEarnings =
    staff.base_monthly_salary -
    halfDayDeduction -
    paidLeaveAdjustment +
    overtimeAddition;
  const netPayable = calculatedEarnings - financialDeduction;

  // Sync amountPaid with netPayable unless user manually changes it
  useEffect(() => {
    if (!isEditMode || payment?.amount_paid === payment?.net_payable) {
      setAmountPaid(netPayable);
    }
  }, [netPayable, isEditMode, payment]);

  console.log(payment, "checking payment props");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      year,
      month,
      remarks: remarks || null,
      savings: Number(savings) || 0.0,
      record_id: payment?.record_id || null,
      attendance: {
        half_days: Number(halfDays) || 0,
        late_days: Number(lateDays) || 0,
        absent_days: absentDays,
        paid_leaves: Number(paidLeaves) || 0,
        present_days: Number(presentDays) || 0,
        overtime_days: Number(overtimeDays) || 0,
      },
      daily_rate: dailyRate,
      amount_paid: Number(amountPaid) || 0.0,
      net_payable: netPayable,
      payment_date: paymentDate,
      payment_mode: paymentMode,
      advance_given: Number(advanceAmount) > 0,
      advance_amount: Number(advanceAmount) || 0.0,
      payment_status: "PAID",
      other_adjustments: Number(otherAdjustments) || 0.0,
      calculated_earnings: calculatedEarnings,
    };

    const updatedSalaryDetails = isEditMode ? data : [data];

    let res;

    if (isEditMode) {
      // Update only salary details via backend salary API
      res = await fetch(
        `${API_ENDPOINTS.UPDATE_sTAFF_SALARY}${staff.id}/salary_detail/${index}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedSalaryDetails),
        }
      );

      // If you want to parse JSON response:
      res = await res.json();
    } else {
      // Create new salary entry or update whole staff object
      res = await dispatch(
        updateStaff({
          id: staff.id,
          data: { salary_detail: updatedSalaryDetails },
        })
      );
    }

    if (res.id === staff.id || res.payload.status === "success") {
      onBack();
      changeStatus();
    }
  };

  const debounceSubmit = useDebouncedCallback(handleSubmit, 1000);

  return (
    <div className="container mx-auto p-4 max-w-full">
      <BackBtn
        onBack={onBack}
        heading={isEditMode ? "Edit Staff Payment" : "Add Staff Payment"}
      />
      <div className="bg-white shadow-md rounded-lg p-6">
        {/* Staff Info */}
        <h3 className="text-lg font-semibold mb-2">Staff Information</h3>
        <div className="space-y-2 mb-6">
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

        {/* Form Fields - Same as before */}
        <div className="mt-4 space-y-6">
          <div className="grid grid-cols-2 gap-4">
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
          </div>

          <h3 className="text-lg font-semibold">Attendance Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label>Present Days (P)</label>
              <input
                type="number"
                value={presentDays}
                onChange={(e) =>
                  setPresentDays(
                    Math.min(30, Math.max(0, Number(e.target.value)))
                  )
                }
                min="0"
                max="30"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div>
              <label>Absent Days (A)</label>
              <input
                type="number"
                value={absentDays}
                readOnly
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-gray-100"
              />
            </div>
            <div>
              <label>Half Days (H)</label>
              <input
                type="number"
                value={halfDays}
                onChange={(e) =>
                  setHalfDays(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div>
              <label>Late Days (L)</label>
              <input
                type="number"
                value={lateDays}
                onChange={(e) =>
                  setLateDays(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div>
              <label>Overtime Days</label>
              <input
                type="number"
                value={overtimeDays}
                onChange={(e) =>
                  setOvertimeDays(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div>
              <label>Paid Leaves</label>
              <input
                type="number"
                value={paidLeaves}
                onChange={(e) =>
                  setPaidLeaves(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
          </div>

          <h3 className="text-lg font-semibold">Financial Adjustments</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label>Advance Amount (AD)</label>
              <input
                type="number"
                value={advanceAmount}
                onChange={(e) =>
                  setAdvanceAmount(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div>
              <label>Savings (SV)</label>
              <input
                type="number"
                value={savings}
                onChange={(e) =>
                  setSavings(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div className="col-span-2">
              <label>Other Adjustments</label>
              <input
                type="number"
                value={otherAdjustments}
                onChange={(e) => setOtherAdjustments(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
          </div>

          <div>
            <label>Remarks</label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <h3 className="text-lg font-semibold">Payment Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label>Payment Mode</label>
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
              <label>Payment Date</label>
              <input
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div className="col-span-2">
              <label>Amount Paid</label>
              <input
                type="number"
                value={amountPaid}
                onChange={(e) => setAmountPaid(Number(e.target.value))}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
          </div>

          <h3 className="text-lg font-semibold">Calculations</h3>
          <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
            <p>Daily Rate (SD): ₹{dailyRate.toFixed(2)}</p>
            <p>Calculated Earnings (E): ₹{calculatedEarnings.toFixed(2)}</p>
            <p>Net Payable (To Pay): ₹{netPayable.toFixed(2)}</p>
            <p className="font-bold text-green-600">
              Final Amount Paid: ₹{Number(amountPaid).toFixed(2)}
            </p>
          </div>

          <button
            onClick={debounceSubmit}
            className="mt-6 w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 font-semibold"
          >
            {isEditMode ? "Update Payment" : "Add Payment"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddStaffPayment;
