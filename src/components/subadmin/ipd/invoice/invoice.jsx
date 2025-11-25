import { IoMdArrowRoundBack } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { IoAdd } from "react-icons/io5";
import { useState } from "react";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import useHospitalServiceVM from "../../../../viewmodels/sub admin/useHospitalServiceVM";
import DischargeForm from "../discharge form/discharge";
import { useDispatch, useSelector } from "react-redux";
import store from "../../../../store.js";
import { format } from "date-fns";

import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable";

function Invoice({ onBack }) {
  const { currentPatient, updateIpdData } = useIpdVM();
  const { hospital_services } = useHospitalServiceVM();
  const dispatch = useDispatch();
  const state = useSelector((state) => state.ipd.hospital_service_data);

  const {
    patient_name,
    age,
    gender,
    address,
    bed_data,
    doctor_data,
    datetime_admission,
    mobile,
    sr_no,
    hospital_service_data,
  } = currentPatient;

  const services = hospital_service_data?.services || [];
  const [toggleForm, setToggleForm] = useState(false);

  const handlePatchReq = async () => {
    const normalizedServices = state.services.map((item) => ({
      fees: String(item.fees),
      total: Number(item.total),
      quantity: String(item.quantity),
      hospital_service_data:
        typeof item.hospital_service_data === "object"
          ? Number(item.hospital_service_data.id)
          : Number(item.hospital_service_data),
    }));
    dispatch({
      type: "ipd/convertServicesIntoValidPayload",
      payload: normalizedServices,
    });
    const payload = store.getState().ipd.hospital_service_data;
    updateIpdData({
      id: currentPatient.id,
      data: { hospital_service_data: payload },
    });
  };

  const generatePDF = () => {
    if (!services || services.length === 0) {
      alert(
        "No services added yet. Please add at least one service to generate PDF."
      );
      return;
    }

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // ← This is the CORRECT way in 2025 (jspdf-autotable v3+)
    // Do NOT do doc.autoTable = autoTable anymore
    // Just call autoTable(doc, { ... })

    // Header
    doc.setFontSize(10);
    doc.text("Patient Name:", 14, 20);
    doc.text("Mobile:", 14, 26);
    doc.text("Address:", 14, 32);
    doc.text("DOA:", 14, 38);

    doc.text(
      `${patient_name} (${age}/${gender === "M" ? "Male" : "Female"})`,
      50,
      20
    );
    doc.text(address || "-", 50, 32);
    doc.text(datetime_admission || "-", 50, 38);

    doc.text("Date:", 140, 20);
    doc.text("Bill No:", 140, 26);
    doc.text("Bed No:", 140, 32);
    doc.text("DOD:", 140, 38);

    const today = format(new Date(), "yyyy-MM-dd");
    doc.text(today, 170, 20);
    doc.text(sr_no || "-", 170, 26);
    doc.text(
      `${bed_data?.name || ""} - ${bed_data?.bed_number || ""}`,
      170,
      32
    );
    doc.text("-", 170, 38);

    // Table – THIS IS THE ONLY CHANGE NEEDED
    const tableColumn = ["Sr", "Service Particulars", "Rate", "Qty", "Total"];
    const tableRows = services.map((srv, index) => {
      const serviceName =
        typeof srv.hospital_service_data === "object"
          ? srv.hospital_service_data?.name
          : hospital_services.find(
              (s) => s.id === Number(srv.hospital_service_data)
            )?.name || "Unknown";

      return [
        index + 1,
        serviceName,
        srv.fees,
        srv.quantity,
        Number(srv.total).toFixed(2),
      ];
    });

    // ← CORRECT way to use autoTable in modern versions
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 50,
      theme: "grid",
      styles: { fontSize: 10, cellPadding: 3 },
      headStyles: { fillColor: [200, 200, 200], textColor: [0, 0, 0] },
      columnStyles: {
        0: { cellWidth: 15 },
        1: { cellWidth: 80 },
        2: { cellWidth: 25, halign: "right" },
        3: { cellWidth: 20, halign: "center" },
        4: { cellWidth: 30, halign: "right" },
      },
    });

    const finalY = doc.lastAutoTable.finalY || 50;

    // Totals
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("NET TOTAL:", 140, finalY + 10);
    doc.text(`${state.net_total?.toFixed(2) || 0}`, 170, finalY + 10, {
      align: "right",
    });

    doc.text("ADVANCED PAID:", 140, finalY + 18);
    doc.text(`${state.total_paid || 0}`, 170, finalY + 18, { align: "right" });

    doc.setFillColor(255, 200, 200);
    doc.rect(14, finalY + 22, 182, 8, "F");
    doc.setTextColor(200, 0, 0);
    doc.setFontSize(12);
    doc.text("BALANCE DUE:", 20, finalY + 28);
    doc.text(`${state.balance?.toFixed(2) || 0}`, 170, finalY + 28, {
      align: "right",
    });

    // Footer
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.text("Doctor's Signature", 30, finalY + 60);
    doc.text("Cashier's Signature", 130, finalY + 60);

    // Save
    doc.save(`Invoice_${sr_no || "IPD"}_${patient_name}.pdf`);
  };

  return (
    <>
      {toggleForm && (
        <DischargeForm
          title="Add Service"
          onClose={() => setToggleForm(false)}
          fields={[
            {
              label: "Service Name",
              name: "serviceId",
              type: "select",
              options: hospital_services,
              required: true,
            },
            {
              label: "Quantity",
              name: "quantity",
              type: "number",
              defaultValue: 1,
              required: true,
            },
            {
              label: "Fees",
              name: "fees",
              type: "number",
              placeholder: "Enter service fees",
              required: true,
            },
          ]}
          onSubmit={async (form) => {
            const objToAddToService = {
              fees: form.fees,
              total: form.quantity * form.fees,
              quantity: form.quantity,
              hospital_service_data: Number(form.serviceId),
            };
            console.log("Form Data:", objToAddToService);
            dispatch({
              type: "ipd/addServicesInsetInitialDataInhospital_service_data",
              payload: objToAddToService,
            });
            setToggleForm(false);
          }}
        />
      )}

      <div className="min-h-screen bg-gray-50 p-4 md:p-6 pb-28">
        {/* Header */}
        <div className="flex items-center justify-between sticky top-0 bg-gray-50 z-10 py-3 border-b">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-2 text-black border border-blue-300 rounded hover:bg-blue-200 transition"
            >
              <IoMdArrowRoundBack className="text-2xl" />
            </button>
            <h2 className="text-xl md:text-2xl font-bold">Invoice Bill</h2>
          </div>
          <button
            onClick={generatePDF}
            className="text-blue-600 font-semibold cursor-pointer text-sm border border-blue-600 px-3 py-1 rounded-md hover:bg-blue-600 hover:text-white transition"
          >
            PDF
          </button>
        </div>

        {/* Patient Info */}
        <div className="bg-white shadow-md rounded-lg p-4 mt-4 text-sm md:text-base">
          <p className="font-semibold capitalize">
            {patient_name} {age} / {gender} {address && `(${address})`}
          </p>
          <p className="text-gray-700 mt-1">
            Bed: {bed_data?.name} - {bed_data?.bed_number} | Doctor:{" "}
            {doctor_data?.doctor_name}
          </p>
          <p className="text-gray-700 mt-1">
            DOA: {datetime_admission} | DOD: -
          </p>
          <p className="text-gray-700 mt-1">
            Mobile: {mobile} | Bill No: {sr_no}
          </p>
        </div>

        {/* Services Section */}
        <div className="bg-white shadow-md rounded-lg p-4 mt-4">
          <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <span className="material-icons text-gray-600">receipt_long</span>
            Services
          </h3>

          {services.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-gray-500 py-8">
              <span className="material-icons text-4xl mb-2">receipt</span>
              <p>No services added</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200 rounded-md text-sm md:text-base">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 border">Sr No.</th>
                    <th className="p-2 border">Service Particular</th>
                    <th className="p-2 border">Fees</th>
                    <th className="p-2 border">Quantity</th>
                    <th className="p-2 border">Total</th>
                    <th className="p-2 border">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((srv, index) => {
                    // Get the service name safely
                    const serviceName =
                      typeof srv.hospital_service_data === "object"
                        ? srv.hospital_service_data?.name
                        : // if it's an ID, find matching name from `servicesData`
                          hospital_services.find(
                            (s) => s.id === Number(srv.hospital_service_data)
                          )?.name || "-";

                    return (
                      <tr key={index} className="text-center hover:bg-gray-50">
                        <td className="p-2 border">{index + 1}</td>
                        <td className="p-2 border">{serviceName}</td>
                        <td className="p-2 border">{srv.fees}</td>
                        <td className="p-2 border">{srv.quantity}</td>
                        <td className="p-2 border">{srv.total}</td>
                        <td className="p-2 border text-red-500">
                          <FiTrash2
                            className="inline text-lg hover:text-red-700 transition cursor-pointer"
                            onClick={() =>
                              dispatch({
                                type: "ipd/deleteServicesInsetInitialDataInhospital_service_data",
                                payload: index,
                              })
                            }
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary Section */}
        <div className="bg-white shadow-md rounded-lg p-4 mt-4 space-y-4 text-sm md:text-base">
          <div className="flex justify-between items-center">
            <label className="font-medium">Discount Amount:</label>
            <input
              type="number"
              value={state?.discount_total || 0}
              name="discount_total"
              onChange={(e) =>
                dispatch({
                  type: "ipd/handleChangeHospital_service_data",
                  payload: {
                    name: e.target.name,
                    value: Number(e.target.value),
                  },
                })
              }
              placeholder="Enter discount"
              className="border rounded-md px-3 py-1 w-32 text-right focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex justify-between items-center">
            <span>Services Total:</span>
            <span className="font-semibold">
              {state.gross_total?.toFixed(2) || 0}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span>Net Total:</span>
            <span className="font-semibold">
              {state.net_total?.toFixed(2) || 0}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <label className="font-medium">Advanced Payment (Deposit):</label>
            <input
              type="number"
              value={state?.total_paid || 0}
              name="advanced_paid"
              onChange={(e) =>
                dispatch({
                  type: "ipd/handleChangeHospital_service_data",
                  payload: {
                    name: e.target.name,
                    value: Number(e.target.value),
                  },
                })
              }
              placeholder="Enter amount"
              className="border rounded-md px-3 py-1 w-32 text-right focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex justify-between items-center text-lg font-semibold text-red-600 border-t pt-3">
            <span>Balance Due:</span>
            <span>{state.balance?.toFixed(2) || 0}</span>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6">
          <button
            onClick={handlePatchReq}
            className="w-full cursor-pointer bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            Save Invoice & Services
          </button>
        </div>

        {/* How to Manage Section */}
        <div className="bg-blue-50 border border-blue-200 text-blue-900 mt-6 p-4 rounded-lg text-sm leading-relaxed">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <span className="material-icons text-blue-500">info</span> How to
            Manage:
          </h4>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <b>Add Services:</b> Tap + (Super Admin) to select/add services
              and quantities.
            </li>
            <li>
              <b>Edit Advanced:</b> Adjust deposit amount (affects balance).
            </li>
            <li>
              <b>Discount:</b> Apply if needed (Super Admin).
            </li>
            <li>
              <b>Negative Balance:</b> Indicates overpayment/credit.
            </li>
            <li>
              <b>Save:</b> Updates hospital_service_data on backend.
            </li>
            <li>
              <b>PDF:</b> Includes full summary with balance status.
            </li>
          </ul>
        </div>

        {/* Floating Add Button */}
        <button
          className="fixed cursor-pointer bottom-8 right-8 bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg text-4xl flex items-center justify-center hover:bg-blue-700 hover:scale-110 active:scale-95 transition-all duration-300 ease-in-out shadow-blue-300/50"
          onClick={() => setToggleForm(true)}
        >
          <IoAdd size={30} />
        </button>
      </div>
    </>
  );
}

export default Invoice;
