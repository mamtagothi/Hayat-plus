import React from "react";
import { FaPrint } from "react-icons/fa";
import { IoMdArrowRoundBack } from "react-icons/io";

const PrintReceipt = ({ patient, onBack }) => {
  const handlePrint = () => {
    window.print();
    onBack?.();
  };

  const totalAmount = patient.total_amount || 0;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4 print:hidden">
        <button
          type="button"
          onClick={() => {
            onBack();
          }}
          className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">Receipt</h2>
      </div>
      <div className="max-w-3xl mx-auto bg-white text-gray-900 p-6 rounded-md shadow-lg border border-blue-200 relative print:shadow-none print:border-none print:rounded-none print:p-0 print:bg-white print:text-black">
        {/* Header */}
        <div className="text-center border-b-2 border-blue-400 pb-2 mb-4">
          <h1 className="text-2xl font-bold text-blue-800">
            HAYATPLUS HOSPITAL
          </h1>
          <div className="text-right text-sm font-semibold text-blue-600">
            Receipt ID: {patient?.id}
          </div>
          <h2 className="text-lg font-semibold underline mt-1 text-blue-700">
            RECEIPT
          </h2>
        </div>

        {/* Patient Info */}
        <div className="bg-blue-50 border border-blue-300 p-4 mb-4 rounded-md text-sm shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2">
            <div>
              <strong className="text-blue-800">PATIENT NAME:</strong>{" "}
              {patient.patient_name} ({patient.age}/{patient.gender})
            </div>
            <div>
              <strong className="text-blue-800">DATE:</strong> {patient.date}
            </div>
            <div>
              <strong className="text-blue-800">MOBILE:</strong>{" "}
              {patient.mobile_no}
            </div>
            <div>
              <strong className="text-blue-800">BILL NO:</strong> {patient.id}
            </div>
            <div>
              <strong className="text-blue-800">ADDRESS:</strong>{" "}
              {patient.address}
            </div>
            <div>
              <strong className="text-blue-800">DSR NO:</strong> D{patient.id}
            </div>
            <div>
              <strong className="text-blue-800">PATIENT ID:</strong> P
              {patient.id}
            </div>
          </div>
        </div>

        {/* Services Table */}
        <div className="text-sm mb-4 overflow-x-auto">
          <table className="w-full border border-blue-300 border-collapse shadow-sm">
            <thead className="bg-blue-100">
              <tr>
                <th className="border border-blue-300 px-2 py-1 text-center">
                  Sr No
                </th>
                <th className="border border-blue-300 px-2 py-1 text-center">
                  Service
                </th>
                <th className="border border-blue-300 px-2 py-1 text-center">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {patient.service_id?.map((s, index) => (
                <tr key={index}>
                  <td className="border border-blue-200 px-2 py-1 text-center">
                    {index + 1}
                  </td>
                  <td className="border border-blue-200 px-2 py-1 text-center">
                    {s.service_name}
                  </td>
                  <td className="border border-blue-200 px-2 py-1 text-center">
                    ₹ {s.service_price.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial Details */}
        <div className="text-sm space-y-1 mb-4 text-right mt-[50px]">
          {/* <p><strong className="text-blue-800">Amount in Words:</strong> {numberToWords(totalAmount)} Only</p> */}
          <p>
            <strong className="text-blue-800">Billed Amount:</strong> ₹{" "}
            {totalAmount.toFixed(2)}
          </p>
          <p>
            <strong className="text-blue-800">Received Amount:</strong> ₹{" "}
            {totalAmount.toFixed(2)}
          </p>
          <p>
            <strong className="text-blue-800">Payment Mode:</strong>{" "}
            {patient.payment_mode}
          </p>
          <p>
            <strong className="text-blue-800">Doctor:</strong>{" "}
            {patient.doctor_data?.doctor_name}
          </p>
        </div>

        {/* Printed On */}
        <div className="text-xs text-gray-500">
          Printed on: {new Date().toLocaleString()}
        </div>

        {/* Print Button */}
        <div className="fixed bottom-6 right-6 print:hidden">
          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
          >
            <FaPrint size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrintReceipt;
