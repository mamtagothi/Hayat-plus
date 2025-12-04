// components/superadmin/certificate/birth/Birth.jsx
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";
import { AiOutlineSearch } from "react-icons/ai";
import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import useBirthCertificateVM from "../../../../viewmodels/super admin/useBithCertificateVM.js";
import { deleteBirthCertificate } from "../../../../models/super admin/birthCertificateSlice.js";
import Loader from "../../../Loader";
import BirthForm from "./birthForm.jsx";
import BackBtn from "../../../BackBtn";
import jsPDF from "jspdf";
import "jspdf-autotable";

const BirthPreviewModal = ({ certificate, onClose }) => {
  const generatePDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();

    // Background Card (same as preview)
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(15 + 30, 15, 180, 260, 15, 15, "F");

    // Date - Right aligned (same as preview)
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`Date: ${certificate.date}`, pageWidth - 25, 25, {
      align: "right",
    });

    // Title
    doc.setFontSize(28);
    doc.setTextColor(0, 150, 136);
    doc.setFont("helvetica", "bold");
    doc.text("BIRTH CERTIFICATE", pageWidth / 2, 50, { align: "center" });

    // Teal Underline
    doc.setDrawColor(0, 150, 136);
    doc.setLineWidth(1.5);
    doc.line(pageWidth / 2 - 50, 55, pageWidth / 2 + 50, 55);

    // Mother Details Section
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.text("Mother Details", 25, 75);

    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text("Name:", 25, 88);
    doc.setFont("helvetica", "bold");
    doc.text(certificate.name.toUpperCase(), 25, 98);

    // Birth Details Section
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Birth Details", 25, 120);

    const details = [
      `This is to certify that the above-named mother delivered a ${certificate.gender} child at our hospital.`,
      `The delivery took place on ${certificate.bod} at ${certificate.bot}.`,
      `The baby weight at birth was ${certificate.weight}.`,
      `The mode of delivery was ${certificate.mode}.`,
      "This certificate is issued at the request of the patient/relatives for official records.",
    ];

    doc.setFontSize(11.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 50, 50);
    let yPos = 135;
    details.forEach((line) => {
      const splitLines = doc.splitTextToSize(line, 160);
      doc.text(splitLines, 25, yPos);
      yPos += splitLines.length * 6.5;
    });

    // Doctor Signature - Right aligned (exactly like preview)
    const doctor = certificate.doctor_data;
    const doctorName =
      typeof doctor === "object" ? doctor.doctor_name : "DR. [NAME]";
    const specialization =
      typeof doctor === "object"
        ? doctor.specialization_id?.specialization_name || ""
        : "";
    const address =
      typeof doctor === "object"
        ? doctor.address || "Aurangabad"
        : "Aurangabad";

    yPos += 20;

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text(doctorName.toUpperCase(), pageWidth - 25, yPos, {
      align: "right",
    });

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100);
    doc.text(specialization, pageWidth - 25, yPos + 10, { align: "right" });
    doc.text(address, pageWidth - 25, yPos + 17, { align: "right" });

    // Save PDF
    doc.save(
      `Birth_Certificate_${certificate.sr_no || "New"}_${
        certificate.name.split(" ")[0]
      }.pdf`
    );
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-full w-full overflow-hidden animate-fadeInScale border border-gray-200"
        style={{ animation: "fadeInScale 0.25s ease" }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-5 py-4 flex justify-between items-center shadow-md">
          <h2 className="text-xl font-semibold tracking-wide">
            Preview Birth Certificate
          </h2>

          <div className="flex gap-3">
            <button
              onClick={generatePDF}
              className="bg-white text-teal-700 px-4 py-2 rounded-lg font-medium shadow hover:bg-gray-100 transition-all"
            >
              Download PDF
            </button>

            <button
              onClick={onClose}
              className="text-white text-3xl leading-none hover:opacity-80 transition"
            >
              ×
            </button>
          </div>
        </div>

        {/* Certificate Body */}
        <div className="p-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-300">
            <p className="text-right text-gray-600 mb-4 font-medium">
              Date: {certificate.date}
            </p>

            <h1 className="text-4xl font-extrabold text-center text-teal-600">
              BIRTH CERTIFICATE
            </h1>

            <div className="w-40 mx-auto h-1 bg-teal-600 rounded-full my-6"></div>

            {/* Mother Details */}
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Mother Details
            </h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
              <p className="text-lg">
                <span className="font-semibold">Name:</span> {certificate.name}
              </p>
            </div>

            {/* Birth Details */}
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Birth Details
            </h3>
            <p className="text-gray-700 leading-relaxed text-justify bg-gray-50 rounded-lg border border-gray-200 p-4">
              This is to certify that the above-named mother delivered a{" "}
              <strong>{certificate.gender}</strong> child at our hospital.
              <br />
              <br />
              The delivery took place on <strong>
                {certificate.bod}
              </strong> at <strong>{certificate.bot}</strong>.
              <br />
              <br />
              The baby weight at birth was <strong>{certificate.weight}</strong>
              .
              <br />
              <br />
              The mode of delivery was <strong>{certificate.mode}</strong>.
              <br />
              <br />
              This certificate is issued at the request of the patient/relatives
              for official records.
            </p>

            {/* Doctor */}
            <div className="mt-10 text-right">
              <p className="text-xl font-bold text-gray-800 tracking-wide">
                {typeof certificate.doctor_data === "object"
                  ? certificate.doctor_data.doctor_name.toUpperCase()
                  : "DR. [NAME]"}
              </p>

              <p className="text-gray-600 text-sm">
                {typeof certificate.doctor_data === "object"
                  ? certificate.doctor_data.specialization_id
                      ?.specialization_name || ""
                  : "SPECIALIST"}
              </p>

              <p className="text-gray-600 text-sm">
                {typeof certificate.doctor_data === "object"
                  ? certificate.doctor_data.address || "Aurangabad"
                  : "Aurangabad"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

const Birth = ({ onBack }) => {
  const dispatch = useDispatch();
  const { allBirth, isLoading } = useBirthCertificateVM();

  const [activeView, setActiveView] = useState("list");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [previewCertificate, setPreviewCertificate] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const searchedData = useMemo(() => {
    if (!allBirth || !Array.isArray(allBirth)) return [];
    if (!searchQuery.trim()) return allBirth;

    const query = searchQuery.toLowerCase();
    return allBirth.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.sr_no?.toLowerCase().includes(query) ||
        item.id?.toString().includes(query)
    );
  }, [allBirth, searchQuery]);

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete birth certificate for "${name}"?`)) {
      dispatch(deleteBirthCertificate(id));
    }
  };

  const handleBackFromForm = () => {
    setActiveView("list");
    setSelectedCertificate(null);
  };

  if (isLoading) return <Loader />;

  if (activeView === "create" || activeView === "edit") {
    return (
      <BirthForm
        certificate={activeView === "create" ? null : selectedCertificate}
        mode={activeView}
        onBack={handleBackFromForm}
      />
    );
  }

  return (
    <div className="p-4 h-[calc(100vh-120px)] overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <BackBtn onBack={onBack} heading="Birth Certificates" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-7">
            <div className="relative w-full sm:w-80">
              <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
              <input
                type="text"
                placeholder="Search by name, SR No, or ID"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
              />
            </div>
            <div className="text-gray-700 text-sm font-medium">
              Total:{" "}
              <span className="text-blue-700 font-bold">
                {searchedData.length}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedCertificate(null);
              setActiveView("create");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md shadow transition"
          >
            + Add Birth Certificate
          </button>
        </div>

        {searchedData.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border">
            <p className="text-gray-500">No birth certificates found</p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow rounded-lg border">
            <table className="min-w-full divide-y divide-gray-200 text-sm bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Sr No</th>
                  <th className="px-4 py-3 text-left">Baby Name</th>
                  <th className="px-4 py-3 text-left">Gender</th>
                  <th className="px-4 py-3 text-left">DOB</th>
                  <th className="px-4 py-3 text-left">Weight</th>
                  <th className="px-4 py-3 text-left">Mode</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {searchedData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{item.sr_no}</td>
                    <td className="px-4 py-3 font-medium">{item.name}</td>
                    <td className="px-4 py-3">{item.gender}</td>
                    <td className="px-4 py-3">{item.bod}</td>
                    <td className="px-4 py-3">{item.weight}</td>
                    <td className="px-4 py-3">{item.mode}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => setPreviewCertificate(item)}
                          className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded shadow transition"
                          title="View Certificate"
                        >
                          <FiEye size={16} />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedCertificate(item);
                            setActiveView("edit");
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded shadow"
                        >
                          <FiEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded shadow"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewCertificate && (
        <BirthPreviewModal
          certificate={previewCertificate}
          onClose={() => setPreviewCertificate(null)}
        />
      )}
    </div>
  );
};

export default Birth;
