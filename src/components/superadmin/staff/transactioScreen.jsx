import { useState } from "react";
import useStaffTrasnactionVM from "../../../viewmodels/sub admin/useStaffTransactionVM.js";
import BackBtn from "../../BackBtn.jsx";
import Loader from "../../Loader.jsx";
import { format } from "date-fns";
import AddTransactionForm from "../../../components/superadmin/staff/addTransactionForm.jsx";

function TransactionScreen({ onBack, data }) {
  const { allTransaction, isLoading } = useStaffTrasnactionVM();

  const [view, setView] = useState("");

  const staffName = data.staff_name?.toUpperCase() || "STAFF";

  // Filter transactions for this staff
  const filterData =
    allTransaction?.filter((d) => d.staff_data?.id === data.id).reverse() || [];

  const latestBalance =
    filterData.length > 0 ? parseFloat(filterData[0].running_balance) : 0;

  if (isLoading) {
    return <Loader />;
  }

  if (view === "Add Cash in" || view === "Add Cash out") {
    return (
      <AddTransactionForm
        heading={view}
        onClose={() => setView("")}
        staffId={data.id}
        latestBalance={latestBalance}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className=" shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-full mx-auto px-4 py-4">
          <BackBtn heading={staffName} onBack={onBack} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-full mx-auto w-full px-4 py-6">
        {/* Transaction List Header */}
        <div className="bg-white rounded-t-xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 text-center font-semibold text-sm py-3 border-b border-gray-200 bg-gray-50">
            <div>Date</div>
            <div className="text-green-600">Cash In</div>
            <div className="text-red-600">Cash Out</div>
          </div>

          {/* Transaction Rows */}
          <div className="divide-y divide-gray-200">
            {filterData.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No transactions found
              </div>
            ) : (
              filterData.map((txn) => (
                <div
                  key={txn.id}
                  className="grid grid-cols-3 items-center py-5 px-4 hover:bg-gray-50 transition"
                >
                  {/* Date & Note */}
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-900">
                      {txn.note === "No note" ? (
                        <span className="text-gray-400 italic">No note</span>
                      ) : (
                        txn.note
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {format(
                        new Date(
                          txn.txn_datetime.replace(" AM", "").replace(" PM", "")
                        ),
                        "yyyy-MM-dd hh:mm:ss a"
                      ).replace(/\s+/g, " ")}
                    </div>
                  </div>

                  {/* Cash In */}
                  <div className="text-center">
                    {txn.type === "CASH_IN" ? (
                      <div className="text-green-600 font-semibold text-lg">
                        ₹{parseFloat(txn.amount).toFixed(2)}
                      </div>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </div>

                  {/* Cash Out */}
                  <div className="text-center">
                    {txn.type === "CASH_OUT" ? (
                      <div className="text-red-600 font-semibold text-lg">
                        ₹{parseFloat(txn.amount).toFixed(2)}
                      </div>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </div>

                  {/* Running Balance - Shown on right side of first column */}
                  <div className="col-span-3 text-right pr-4 -mt-3">
                    <span className="text-xs text-gray-500">Balance </span>
                    <span className="font-medium text-gray-800">
                      ₹{parseFloat(txn.running_balance).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))
            )}
            {/* Bottom Action Buttons - Fixed */}
            <div className="max-w-4xl px-4 py-4 fixed bottom-0">
              <div className="grid grid-cols-2 gap-4">
                <button
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 cursor-pointer rounded-xl transition transform active:scale-95"
                  onClick={() => setView("Add Cash in")}
                >
                  Cash In
                </button>
                <button
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-6 cursor-pointer rounded-xl transition transform active:scale-95"
                  onClick={() => setView("Add Cash out")}
                >
                  Cash Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TransactionScreen;
