import {
  FiArrowLeft,
  FiChevronDown,
  FiChevronUp,
  FiArrowUp,
  FiArrowDown,
} from "react-icons/fi";
import { useState } from "react";
import useStaffTransactionVM from "../../../viewmodels/sub admin/useStaffTransactionVM";
import Loader from "../../../components/Loader.jsx";

const AllTransactions = () => {
  const { allTransaction, isLoading } = useStaffTransactionVM();
  const [expandedStaff, setExpandedStaff] = useState({});

  // Toggle collapse
  const toggleExpand = (staffId) => {
    setExpandedStaff((prev) => ({
      ...prev,
      [staffId]: !prev[staffId],
    }));
  };

  // Calculate Summary
  const totalInflow =
    allTransaction
      ?.filter((t) => t.type === "CASH_IN")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 0;

  const totalOutflow =
    allTransaction
      ?.filter((t) => t.type === "CASH_OUT")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 0;

  const totalBalance = totalInflow - totalOutflow;

  // Group transactions by staff
  const groupedByStaff =
    allTransaction?.reduce((acc, txn) => {
      const staffId = txn.staff_data.id;
      if (!acc[staffId]) {
        acc[staffId] = {
          staff: txn.staff_data,
          transactions: [],
          inflow: 0,
          outflow: 0,
          balance: 0,
        };
      }
      acc[staffId].transactions.push(txn);

      if (txn.type === "CASH_IN") {
        acc[staffId].inflow += parseFloat(txn.amount);
      } else {
        acc[staffId].outflow += parseFloat(txn.amount);
      }
      acc[staffId].balance = acc[staffId].inflow - acc[staffId].outflow;

      return acc;
    }, {}) || {};

  if (isLoading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-3 space-y-4 pb-20">
        {/* Summary */}
        <div className="bg-white rounded-xl shadow p-4 space-y-3">
          <h2 className="text-base font-semibold text-gray-800">
            Overall Summary
          </h2>

          <div className="flex gap-2">
            <div className="flex-1 bg-green-50 rounded-xl p-3 flex items-center gap-2">
              <div className="bg-green-200 p-2 rounded-full">
                <FiArrowUp className="text-green-700" size={16} />
              </div>
              <div>
                <p className="text-xs text-gray-600">Inflows</p>
                <p className="text-lg font-bold text-green-700">
                  ₹{totalInflow.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex-1 bg-red-50 rounded-xl p-3 flex items-center gap-2">
              <div className="bg-red-200 p-2 rounded-full">
                <FiArrowDown className="text-red-700" size={16} />
              </div>
              <div>
                <p className="text-xs text-gray-600">Outflows</p>
                <p className="text-lg font-bold text-red-700">
                  ₹{totalOutflow.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-600 text-white rounded-xl p-4 flex items-center gap-3">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16..." />
            </svg>
            <div>
              <p className="text-xs opacity-90">Total Balance</p>
              <p className="text-xl font-bold">₹{totalBalance.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Staff Transactions */}
        {Object.values(groupedByStaff).map((group) => {
          const isExpanded = expandedStaff[group.staff.id];

          return (
            <div key={group.staff.id} className="bg-white rounded-xl shadow">
              {/* Staff Header */}
              <div
                className="p-4 flex items-center justify-between cursor-pointer"
                onClick={() => toggleExpand(group.staff.id)}
              >
                <div className="flex-1 space-y-0.5">
                  <h3 className="text-base font-semibold">
                    {group.staff.staff_name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {group.staff.department} • {group.staff.mobile_no}
                  </p>
                  <p className="text-xs text-gray-400">
                    In: ₹{group.inflow.toFixed(2)} • Out: ₹
                    {group.outflow.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                    {group.transactions.length} Txns
                  </span>

                  <span
                    className={`text-sm font-bold ${
                      group.balance >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    ₹{Math.abs(group.balance).toFixed(2)}
                  </span>

                  {isExpanded ? (
                    <FiChevronUp size={18} className="text-gray-500" />
                  ) : (
                    <FiChevronDown size={18} className="text-gray-500" />
                  )}
                </div>
              </div>

              {/* Expanded List */}
              {isExpanded && (
                <div className="border-t px-4 py-3 space-y-3">
                  {group.transactions.map((txn) => (
                    <div
                      key={txn.id}
                      className="bg-gray-50 rounded-lg p-3 flex items-start justify-between"
                    >
                      <div className="flex-1 flex gap-2">
                        {txn.type === "CASH_IN" ? (
                          <FiArrowUp className="text-green-600" size={16} />
                        ) : (
                          <FiArrowDown className="text-red-600" size={16} />
                        )}

                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {txn.category}
                          </p>
                          <p className="text-xs text-gray-500">{txn.note}</p>
                          <p className="text-[10px] text-gray-400">
                            {txn.txn_datetime}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p
                          className={`text-sm font-bold ${
                            txn.type === "CASH_IN"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {txn.type === "CASH_IN" ? "+" : "-"}₹
                          {parseFloat(txn.amount).toFixed(2)}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          Bal: ₹{parseFloat(txn.running_balance).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Empty State */}
        {allTransaction?.length === 0 && (
          <div className="text-center py-10">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-20 h-20 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No transactions found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllTransactions;
