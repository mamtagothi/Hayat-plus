import BackBtn from "../../BackBtn";

function ViewDetails({ lab, onBack }) {
  if (!lab) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-4 sm:p-6">
      {/* Header */}
      <BackBtn heading="Patient Details" onBack={onBack} />

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6 max-w-6xl mx-auto">
        {/* Patient Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 mb-5 pb-5 border-b border-gray-200">
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 capitalize">
              {lab.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                SR: {lab.sr_no}
              </span>
              <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                ID: {lab.id}
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                {lab.gender}
              </span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-3 min-w-[200px]">
            <p className="text-blue-600 text-xs font-medium mb-0.5">
              Date & Time
            </p>
            <p className="text-blue-900 font-semibold text-sm">
              {lab.date_time}
            </p>
          </div>
        </div>

        {/* Patient Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-7">
          {/* Personal Info Card */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Personal Information
            </h3>
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Age</span>
                <span className="font-medium text-gray-900">
                  {lab.age} years
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Mobile</span>
                <span className="font-medium text-gray-900">
                  {lab.mobile_no}
                </span>
              </div>
            </div>
          </div>

          {/* Address Card */}
          <div className="bg-gray-50 rounded-xl p-4 md:col-span-2 lg:col-span-1">
            <h3 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Address
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {lab.address}
            </p>
          </div>

          {/* Payment Summary Card */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
            <h3 className="text-base font-semibold mb-3">Payment Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Total Amount</span>
                <span className="font-bold text-base">₹{lab.total_amount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Paid Amount</span>
                <span className="font-semibold">₹{lab.paid_amount}</span>
              </div>
              <div className="flex justify-between items-center border-t border-blue-400 pt-2">
                <span className="text-blue-100 font-medium">Balance</span>
                <span
                  className={`font-bold text-base ${
                    lab.unpaid_amount > 0 ? "text-red-300" : "text-green-300"
                  }`}
                >
                  ₹{lab.unpaid_amount}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-7">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Services</h3>
            <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs font-medium">
              {lab.service_data?.length || 0} services
            </span>
          </div>

          {lab.service_data && lab.service_data.length > 0 ? (
            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-200/60">
                    <tr>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Service Name
                      </th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Price (₹)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-sm">
                    {lab.service_data.map((srv) => (
                      <tr
                        key={srv.id}
                        className="hover:bg-gray-100/50 transition-colors"
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                            <span className="text-gray-800">
                              {srv.service_name}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <span className="text-gray-900 font-medium">
                            ₹{srv.service_price}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-200">
              <div className="text-gray-400 mb-2">
                <svg
                  className="w-10 h-10 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-gray-500 text-base">No services added</p>
              <p className="text-gray-400 text-xs mt-1">
                Services will appear here once added
              </p>
            </div>
          )}
        </div>

        {/* Payment Details */}
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Payment Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <p className="text-gray-500 text-xs mb-1">Payment Mode</p>
              <p className="font-semibold text-gray-800 text-sm">
                {lab.payment_mode}
              </p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <p className="text-gray-500 text-xs mb-1">Total Amount</p>
              <p className="font-semibold text-gray-800 text-sm">
                ₹{lab.total_amount}
              </p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <p className="text-gray-500 text-xs mb-1">Paid Amount</p>
              <p className="font-semibold text-green-600 text-sm">
                ₹{lab.paid_amount}
              </p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <p className="text-gray-500 text-xs mb-1">Unpaid Amount</p>
              <p
                className={`font-semibold text-sm ${
                  lab.unpaid_amount > 0 ? "text-red-600" : "text-green-600"
                }`}
              >
                ₹{lab.unpaid_amount}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewDetails;
