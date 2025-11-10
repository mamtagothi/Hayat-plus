// import useIpdVM from "../../viewmodels/sub admin/useIpdVM.js";
// import { useOpdViewModel } from "../../viewmodels/sub admin/useOpdVM.js";
// import useScalpVM from "../../viewmodels/sub admin/useScalpVM.js";
// import useLabVM from "../../viewmodels/sub admin/useLabsVM.js";
// import Loader from "../../components/Loader.jsx";

// function Report() {
//   const { patients: ipd, loading } = useIpdVM();
//   const { patients, isLoading } = useOpdViewModel();
//   const { allLabsData, loading: labLoading } = useLabVM();
//   const { allScalpData, loading: scalpLoading } = useScalpVM();

//   console.log(
//     "ipd: ",
//     ipd,
//     "opd: ",
//     patients,
//     "lab: ",
//     allLabsData,
//     "scalp: ",
//     allScalpData
//   );

//   if (loading && isLoading && labLoading && scalpLoading) {
//     return <Loader />;
//   }

//   return (
//     <>
//       <h1>this is report section</h1>
//     </>
//   );
// }

// export default Report;

import React, { useState, useMemo } from "react";
import useIpdVM from "../../viewmodels/sub admin/useIpdVM.js";
import { useOpdViewModel } from "../../viewmodels/sub admin/useOpdVM.js";
import useScalpVM from "../../viewmodels/sub admin/useScalpVM.js";
import useLabVM from "../../viewmodels/sub admin/useLabsVM.js";
import Loader from "../../components/Loader.jsx";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { format } from "date-fns";

// Excel Export Utility
const exportToExcel = (data, filename = "report.xlsx") => {
  if (!data || data.length === 0) {
    alert("No data to export!");
    return;
  }

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

  // Auto-size columns
  const max_width = data.reduce((w, r) => {
    Object.keys(r).forEach((k) => {
      const length = String(r[k] || "").length;
      w[k] = Math.max(w[k] || 10, length);
    });
    return w;
  }, {});
  worksheet["!cols"] = Object.keys(max_width).map((key) => ({
    wch: max_width[key],
  }));

  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  saveAs(blob, filename);
};

function Report() {
  const { patients: ipd, loading: ipdLoading } = useIpdVM();
  const { patients: opd, isLoading: opdLoading } = useOpdViewModel();
  const { allLabsData: lab, loading: labLoading } = useLabVM();
  const { allScalpData: scalp, loading: scalpLoading } = useScalpVM();

  const [type, setType] = useState("IPD");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Filter data based on type and date range
  const filteredData = useMemo(() => {
    let rawData = [];
    if (type === "IPD") rawData = ipd || [];
    if (type === "OPD") rawData = opd || [];
    if (type === "SCALP") rawData = scalp || [];
    if (type === "LAB") rawData = lab || [];

    if (!fromDate && !toDate) return rawData;

    // Format date for comparison (YYYY-MM-DD)
    const parseDate = (dateStr) => {
      if (!dateStr) return null;
      try {
        return format(new Date(dateStr), "yyyy-MM-dd");
      } catch {
        return null;
      }
    };

    const from = parseDate(fromDate);
    const to = parseDate(toDate);

    return rawData.filter((item) => {
      let itemDate = "";

      if (type === "IPD")
        itemDate = item.date || item.datetime_admission?.split(" ")[0];
      if (type === "OPD") itemDate = item.date?.split(" ")[0];
      if (type === "SCALP") itemDate = item.date?.split(" ")[0];
      if (type === "LAB") itemDate = item.date_time?.split(" ")[0];

      if (!itemDate) return false;

      const [d, m, y] = itemDate.split(/[-/]/);
      const formatted = `${y.padStart(4, "20")}-${m.padStart(
        2,
        "0"
      )}-${d.padStart(2, "0")}`;

      if (from && formatted < from) return false;
      if (to && formatted > to) return false;

      return true;
    });
  }, [type, fromDate, toDate, ipd, opd, lab, scalp]);

  // Transform data for Excel (flatten nested objects)
  const excelData = useMemo(() => {
    return filteredData.map((item) => {
      if (type === "IPD") {
        return {
          "Sr No": item.sr_no,
          Date: item.date,
          "Patient Name": item.patient_name,
          Age: item.age,
          Gender: item.gender,
          Mobile: item.mobile,
          Address: item.address,
          "Doctor Name": item.doctor_data?.doctor_name || "",
          "Bed No": item.bed_data?.bed_number || "",
          "Admission DateTime": item.datetime_admission,
          "Discharge Status": item.discharge_status,
          "Total Amount": item.hospital_service_data?.net_total || 0,
          Paid: item.hospital_service_data?.total_paid || 0,
          Balance: item.hospital_service_data?.balance || 0,
        };
      }

      if (type === "OPD") {
        return {
          "Sr No": item.sr_no,
          Date: item.date?.split(" ")[0],
          "Patient Name": item.patient_name,
          Age: item.age,
          Gender: item.gender,
          Mobile: item.mobile_no,
          Address: item.address,
          "Doctor Name": item.doctor_data?.doctor_name || "",
          "Total Amount": item.total_amount,
          "Payment Mode": item.payment_mode,
        };
      }

      if (type === "SCALP") {
        return {
          "Sr No": item.sr_no,
          Date: item.date?.split(" ")[0],
          "Patient Name": item.patient_name,
          Age: item.age,
          Gender: item.gender,
          Mobile: item.mobile,
          Address: item.address,
          "Doctor Name": item.doctor_data?.doctor_name || "",
          "Admission DateTime": item.datetime_admission,
          Fees: item.fees,
          "Discharge Status": item.discharge_status,
        };
      }

      if (type === "LAB") {
        return {
          "Sr No": item.sr_no,
          Name: item.name,
          Age: item.age,
          Gender: item.gender,
          Mobile: item.mobile_no,
          Address: item.address,
          "Date Time": item.date_time,
          "Total Amount": item.total_amount,
          "Paid Amount": item.paid_amount,
          "Unpaid Amount": item.unpaid_amount,
          "Payment Mode": item.payment_mode,
          Services:
            item.service_data?.map((s) => s.service_name).join(", ") || "",
        };
      }

      return {};
    });
  }, [filteredData, type]);

  // Show loader if any data is loading
  if (ipdLoading || opdLoading || labLoading || scalpLoading) {
    return <Loader />;
  }

  const handleDownload = () => {
    const filename = `${type}_Report_${fromDate || "all"}_to_${
      toDate || "all"
    }.xlsx`;
    exportToExcel(excelData, filename);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Reports
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Search Criteria
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Type Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              >
                <option value="IPD">IPD</option>
                <option value="OPD">OPD</option>
                <option value="SCALP">SCALP</option>
                <option value="LAB">LAB</option>
              </select>
            </div>

            {/* From Date */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            {/* To Date */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>
          </div>

          {/* Download Button */}
          <div className="flex justify-center">
            <button
              onClick={handleDownload}
              disabled={filteredData.length === 0}
              className={`px-12 py-4 rounded-lg font-semibold text-white text-lg transition-all transform hover:scale-105 ${
                filteredData.length === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 shadow-lg"
              }`}
            >
              {filteredData.length === 0
                ? "No Data to Download"
                : "Download Excel"}
            </button>
          </div>

          {/* Summary */}
          <div className="mt-6 text-center text-gray-600">
            <p>
              Showing <strong>{filteredData.length}</strong> records for{" "}
              <strong>{type}</strong>
              {fromDate && ` from ${fromDate}`}
              {toDate && ` to ${toDate}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Report;
