import { useState } from "react";
import { useDispatch } from "react-redux";
import BackBtn from "../../BackBtn";
import { createStaffTransaction } from "../../../models/sub admin/staffTransactionSlice";
import { format } from "date-fns";

const CATEGORIES = ["ADVANCE", "BONUS", "SALARY", "PENALTY", "OTHER"];

function AddTransactionForm({ heading, onClose, staffId, latestBalance = 0 }) {
  const dispatch = useDispatch();

  const isCashIn = heading === "Add Cash in";
  const type = isCashIn ? "CASH_IN" : "CASH_OUT";

  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState("ADVANCE");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setLoading(true);

    const amountNum = parseFloat(amount);
    const newBalance = isCashIn
      ? latestBalance + amountNum
      : latestBalance - amountNum;

    const payload = {
      staff_data: staffId,
      type,
      amount: amountNum.toFixed(2),
      note: note.trim() || "No note",
      category,
      txn_datetime: format(new Date(), "yyyy-MM-dd hh:mm:ss a"), // e.g., 2025-11-24 10:51:41 AM
      running_balance: newBalance.toFixed(2),
    };

    try {
      await dispatch(createStaffTransaction(payload)).unwrap();
      onClose(); // Close form on success
    } catch (err) {
      console.error("Failed to add transaction:", err);
      alert("Failed to add transaction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-full mx-auto px-4 py-4 w-full">
          <BackBtn heading={heading} onBack={onClose} />
        </div>
      </div>

      {/* Indicator Bar */}
      <div className="max-w-full mx-auto w-full px-4 mt-4">
        <div
          className={`text-center py-3 rounded-xl text-lg font-medium ${
            isCashIn ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {isCashIn ? "Checkmark Cash In" : "Cross Cash Out"}
        </div>
      </div>

      {/* Form Card */}
      <div className="flex-1 max-w-full mx-auto w-full px-4 py-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-6 space-y-6"
        >
          {/* Amount */}
          <div>
            <label className="block text-lg font-medium text-gray-800 mb-2">
              Amount <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                // placeholder="Enter amount"
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-lg font-medium text-gray-800 mb-2">
              Note (Optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note for this transaction"
              className="w-full px-4 py-4 border border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-lg font-medium text-gray-800 mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-4 border border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: "right 1rem center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "12px",
              }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0) + cat.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-4 rounded-xl transition active:scale-95 disabled:opacity-70"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 font-bold py-4 rounded-xl text-white transition active:scale-95 ${
                isCashIn
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-green-600 hover:bg-green-700"
              } disabled:opacity-70`}
            >
              {loading ? "Adding..." : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>

      {/* Bottom padding for mobile */}
      <div className="h-20" />
    </div>
  );
}

export default AddTransactionForm;
