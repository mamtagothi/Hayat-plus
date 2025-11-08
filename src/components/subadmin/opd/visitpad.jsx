import { IoMdArrowRoundBack } from "react-icons/io";
import { useEffect, useRef, useState } from "react";
import React from "react";
import { IoAdd } from "react-icons/io5";
import AddVisitForm from "./addVisitForm";
import { HiPencilAlt, HiTrash } from "react-icons/hi";
import useVisitVM from "../../../viewmodels/useVisitVM";
import { useOpdViewModel } from "../../../viewmodels/sub admin/useOpdVM";

function VisitPad({ onBack, patient }) {
  const visitRefs = useRef({});
  const [view, setView] = useState("visit");
  const [editableVisitPadData, setEditableVsistPadData] = useState(null);
  const { deleteVisitData } = useVisitVM();
  const { changeStatus } = useOpdViewModel();

  // Scroll to specific visit when date is clicked
  const scrollToVisit = (visitId) => {
    if (visitRefs.current[visitId]) {
      visitRefs.current[visitId].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      // year: 'numeric'
    });
  };

  // Get all visits including current data
  const getAllVisits = () => {
    const currentVisit = {
      id: "current",
      datetime: patient.date,
      chief_complaints: patient.chief_complaints || [],
      vitals: patient.vitals || {},
      examination: patient.examination || {},
      given_medicine: patient.given_medicine || [],
      diagnosis_detail: patient.diagnosis_detail || [],
      adviced: patient.adviced || [],
      Note: patient.Note || [],
      nextVisit: patient.nextVisit || [],
      suggested_diet: patient.suggested_diet || [],
      past_history: patient.past_history || [],
    };

    return [currentVisit, ...(patient.visits || [])];
  };

const [visits, setVisits] = useState(getAllVisits());

// Handle Delete Visit
const handleDeleteVisit = async (id) => {
  const confirmed = window.confirm("Are you sure you want to delete this visit?");
  if (!confirmed) return;

  try {
    const response = await deleteVisitData(id); // delete from API
    console.log(response, "delete res from the api");
    if (response.meta.requestStatus ===  "fulfilled") {
      // filter out the deleted visit locally
      setVisits((prev) => prev.filter((v) => v.id !== id));
      alert("Visit deleted successfully.");
    } else {
      alert("Failed to delete visit. Please try again.");
    }
  } catch (error) {
    console.error("Error deleting visit:", error);
    alert("Something went wrong while deleting.");
  }
};

  // Set ref for each visit
  useEffect(() => {
    visits.forEach((visit) => {
      if (visit.id && !visitRefs.current[visit.id]) {
        visitRefs.current[visit.id] = document.getElementById(
          `visit-${visit.id}`
        );
      }
    });
  }, [visits]);

  if(view === "add")  {
    return (
      <AddVisitForm setView={setView} patient={patient} setVisits={setVisits} showPreviousData={true} showPatientInfo={false} reqtype="createVisit"/>
    )
  }

  if (view === "edit") {
    return (
      <AddVisitForm setView={setView} patient={patient} setVisits={setVisits} visitData={editableVisitPadData} showPreviousData={false} showPatientInfo={false} reqtype="updateVisit"/>
    )
  }

  return (
    <div className="p-4 min-h-screen relative bg-gray-50">
      {" "}
      {/* Added light background for professional feel; increased padding */}
      {/* === HEADER === */}
      <div className="flex items-center gap-4 sticky top-0 bg-white z-50 py-3 px-4 border-b print:hidden shadow-sm">
        <button
          type="button"
          onClick={() => {onBack(); changeStatus()}}
          className="p-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100 transition"
        >
          <IoMdArrowRoundBack className="text-xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
          Visit Pad
        </h2>
      </div>
      {/* === PATIENT INFO CARD (Top Layer) === */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4 mx-4 my-6 sticky top-16 z-40 print:sticky print:top-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
              Patient Name
            </label>
            <p className="font-semibold text-gray-900 truncate">
              {patient.patient_name}
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
              Age
            </label>
            <p className="font-semibold text-gray-900">{patient.age} yrs</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
              Gender
            </label>
            <p className="font-semibold text-gray-900 capitalize">
              {patient.gender}
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
              Mobile
            </label>
            <p className="font-semibold text-gray-900">{patient.mobile_no}</p>
          </div>
        </div>
      </div>
      {/* === MAIN LAYOUT (Visit Dates + Content) === */}
      <div className="flex flex-col lg:flex-row gap-6 mt-24 lg:mt-0 relative z-10 px-4">
        {" "}
        {/* Increased mt for mobile to account for sticky elements; added horizontal padding */}
        {/* === STICKY VISIT DATES SIDEBAR (Desktop) === */}
        <aside className="hidden lg:block w-32 flex-shrink-0">
          {" "}
          {/* Slightly wider for better button sizing */}
          <div className="sticky top-32 bg-white rounded-xl p-4 shadow-md border border-gray-200 max-h-[calc(100vh-8rem)] overflow-y-auto">
            {" "}
            {/* Adjusted top for better alignment; made scrollable to prevent cutoff with many visits; white bg for clean look */}
            <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-4">
              Visit Dates
            </h3>
            <div className="flex flex-col items-center gap-4">
              {" "}
              {/* Increased gap for breathing room */}
              {visits.map((visit, index) => {
                const dateParts = formatDate(visit.datetime).split(" ");
                return (
                  <React.Fragment key={visit.id || index}>
                    {index !== 0 && (
                      <div className="w-0.5 h-4 bg-gray-200"></div>
                    )}
                    <button
                      onClick={() => scrollToVisit(visit.id || index)}
                      className="w-24 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-center transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300 cursor-pointer"
                    >
                      <p className="text-blue-800 text-sm font-semibold leading-tight">
                        {dateParts[0]}
                      </p>
                      <p className="text-blue-600 text-xs">{dateParts[1]}</p>
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </aside>
        {/* === MAIN VISIT CONTENT === */}
        <main className="flex-1 space-y-8 pb-28 lg:pb-8">
          {" "}
          {/* Increased bottom padding for mobile bottom nav */}
          {visits.map((visit, index) => (
            <article
              key={visit.id || index}
              id={`visit-${visit.id || index}`}
              ref={(el) => (visitRefs.current[visit.id || index] = el)}
              className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden"
            >
{/* Visit Header */}
<header className="bg-blue-600 px-6 py-4 text-white rounded-t-xl">
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
    {/* Left: Date */}
    <h3 className="text-lg font-semibold">{formatDate(visit.datetime)}</h3>

    {/* Right: Doctor + Action Buttons */}
    <div className="flex items-center gap-3">
      {visit.doctor_data && (
        <span className="text-sm opacity-90">
          By:{" "}
          <span className="font-medium">
            {visit.doctor_data.doctor_name}
          </span>
        </span>
      )}

      {/* Action Buttons (Edit + Delete) */}
      {index !== 0 && (
        <div className="flex items-center gap-2">
          {/* Edit Button */}
          <button
            className="p-2 transition text-blue-600 bg-white cursor-pointer hover:bg-blue-50 hover:scale-105 rounded"
            title="Edit this visit"
            onClick={() => {setView("edit"); setEditableVsistPadData(visit)} }
          >
            <HiPencilAlt className="w-5 h-5" />
          </button>

          {/* Delete Button */}
          <button
            className="p-2 transition text-red-600 bg-white cursor-pointer hover:bg-red-50 hover:scale-105 rounded"
            title="Delete this visit"
            onClick={() => handleDeleteVisit(visit.id)}
          >
            <HiTrash className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  </div>
</header>



              {/* Visit Content */}
              <div className="p-6 space-y-8 text-sm">
                {" "}
                {/* Increased padding for airier feel */}
                {/* Chief Complaints */}
                <Section title="Chief Complaints" icon="Speech bubble">
                  {visit.chief_complaints?.length > 0 ? (
                    <div className="space-y-3">
                      {visit.chief_complaints.map((c, i) => (
                        <div
                          key={i}
                          className="flex flex-wrap justify-between items-center gap-3 p-3 bg-gray-50 rounded-lg text-sm border border-gray-100"
                        >
                          <span className="font-medium text-gray-800">
                            {c.complaints_data?.name}
                          </span>
                          {c.duration && (
                            <span className="text-xs text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200">
                              {c.duration}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No chief complaints recorded" />
                  )}
                </Section>
                {/* Vitals */}
                <Section title="Vitals" icon="Chart">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    <VitalItem
                      label="BP"
                      value={visit.vitals?.BP}
                      unit="mmHg"
                    />
                    <VitalItem
                      label="Pulse"
                      value={visit.vitals?.PR}
                      unit="bpm"
                    />
                    <VitalItem
                      label="SPO₂"
                      value={visit.vitals?.SPO}
                      unit="%"
                    />
                    <VitalItem
                      label="Temp"
                      value={visit.vitals?.Temp}
                      unit="°F"
                    />
                    <VitalItem
                      label="Sugar"
                      value={visit.vitals?.Sugar}
                      unit="mg/dL"
                    />
                    <VitalItem
                      label="Weight"
                      value={visit.vitals?.Weight}
                      unit="kg"
                    />
                  </div>
                </Section>
                {/* Examination */}
                <Section title="Examination" icon="Magnifying glass">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <ExamItem label="PA" value={visit.examination?.PA} />
                    <ExamItem label="RS" value={visit.examination?.RS} />
                    <ExamItem label="CNS" value={visit.examination?.CNS} />
                    <ExamItem label="CVS" value={visit.examination?.CVS} />
                    <ExamItem
                      label="Others"
                      value={visit.examination?.opinion}
                      fullWidth
                    />
                  </div>
                </Section>
                {/* Prescription */}
                <Section title="Prescription" icon="Pill">
                  {visit.given_medicine?.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            {[
                              "#",
                              "Type",
                              "Medicine",
                              "Dosage",
                              "When",
                              "Freq",
                              "Qty",
                            ].map((h) => (
                              <th
                                key={h}
                                className="px-4 py-3 text-left font-medium text-gray-600 uppercase tracking-wider text-xs"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {visit.given_medicine.map((m, i) => (
                            <tr key={i} className="hover:bg-gray-50">
                              <td className="px-4 py-3">{i + 1}</td>
                              <td className="px-4 py-3 text-gray-600">
                                {m.medicine_data?.medicine_type || "TAB"}
                              </td>
                              <td className="px-4 py-3 font-medium">
                                {m.medicine_data?.medicine_name ||
                                  m.medicine_data?.composition}
                              </td>
                              <td className="px-4 py-3">{m.doses}</td>
                              <td className="px-4 py-3">{m.intake_type}</td>
                              <td className="px-4 py-3 text-gray-600">
                                {m.frequency || "—"}
                              </td>
                              <td className="px-4 py-3 font-medium">
                                {m.quantity}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <EmptyState message="No medicines prescribed" />
                  )}
                </Section>
                {/* Diagnosis */}
                <Section title="Diagnosis" icon="Tag">
                  {visit.diagnosis_detail?.length > 0 ? (
                    <div className="space-y-3">
                      {visit.diagnosis_detail.map((d, i) => (
                        <div
                          key={i}
                          className="flex justify-between items-center p-3 bg-amber-50 border border-amber-100 rounded-lg text-sm"
                        >
                          <span className="font-medium text-amber-900">
                            {d.diagnosis_data?.diagnosis_name}
                          </span>
                          {d.duration && (
                            <span className="text-xs text-amber-700">
                              {d.duration}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No diagnosis recorded" />
                  )}
                </Section>
                {/* Advice */}
                <Section title="Advice" icon="Lightbulb">
                  {visit.adviced?.length > 0 ? (
                    <ul className="space-y-2 text-sm">
                      {visit.adviced.map((a, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-green-600 mt-1">•</span>{" "}
                          {/* Replaced icon with bullet for simplicity */}
                          <div>
                            <span className="font-medium">
                              {a.opinion_details_data?.opinion_name}
                            </span>
                            {a.datetime && (
                              <span className="text-xs text-gray-500 ml-2">
                                ({new Date(a.datetime).toLocaleDateString()})
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <EmptyState message="No advice given" />
                  )}
                </Section>
                {/* Next Visit */}
                <Section title="Next Visit" icon="Calendar">
                  {visit.nextVisit?.length > 0 ? (
                    <div className="space-y-3">
                      {visit.nextVisit.map((n, i) => (
                        <div
                          key={i}
                          className="flex justify-between p-3 bg-blue-50 border border-blue-100 rounded-lg text-sm"
                        >
                          <span className="font-medium text-blue-900">
                            {n.visit}
                          </span>
                          {n.datetime && (
                            <span className="text-xs text-blue-700">
                              {new Date(n.datetime).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No next visit scheduled" />
                  )}
                </Section>
                {/* Suggested Diet */}
                <Section title="Suggested Diet" icon="Salad">
                  {visit.suggested_diet?.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {visit.suggested_diet.map((d, i) => (
                        <div
                          key={i}
                          className="p-3 bg-green-50 border border-green-100 rounded-lg text-green-800 text-sm font-medium"
                        >
                          {d.name}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No diet suggestions" />
                  )}
                </Section>
                {/* Past History */}
                <Section title="Past History" icon="Scroll">
                  {visit.past_history?.length > 0 ? (
                    <div className="space-y-3">
                      {visit.past_history.map((h, i) => (
                        <div
                          key={i}
                          className="flex justify-between p-3 bg-purple-50 border border-purple-100 rounded-lg text-sm"
                        >
                          <span className="font-medium text-purple-900">
                            {h.past_history_data?.name}
                          </span>
                          {h.duration && (
                            <span className="text-xs text-purple-700">
                              {h.duration}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No past history recorded" />
                  )}
                </Section>
                {/* Notes */}
                <Section title="Notes" icon="Pencil">
                  {visit.Note?.length > 0 ? (
                    <div className="space-y-3 text-sm">
                      {visit.Note.map((n, i) => (
                        <div
                          key={i}
                          className="p-4 bg-gray-50 border-l-4 border-gray-300 rounded-r-lg italic text-gray-700"
                        >
                          {n.opinion_details_data?.opinion_name}
                          {n.datetime && (
                            <p className="text-xs text-gray-500 mt-2">
                              — {new Date(n.datetime).toLocaleString()}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No notes recorded" />
                  )}
                </Section>
              </div>
            </article>
          ))}
        </main>
      </div>
      {/* === MOBILE BOTTOM NAV === */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-30 shadow-lg">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide px-3">
          {visits.map((visit, index) => (
            <button
              key={visit.id || index}
              onClick={() => scrollToVisit(visit.id || index)}
              className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-full whitespace-nowrap hover:bg-blue-100 transition"
            >
              {formatDate(visit.datetime)}
            </button>
          ))}
        </div>
      </div>
      <button
        className="fixed cursor-pointer bottom-8 right-8 z-30 bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg text-4xl flex items-center justify-center hover:bg-blue-700 hover:scale-110 active:scale-95 transition-all duration-300 ease-in-out shadow-blue-300/50"
        onClick={() => setView("add")}
      >
        <IoAdd size={30} />
      </button>
    </div>
  );
}

const Section = ({ title, icon, children }) => (
  <section>
    <h4 className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 mb-3">
      {icon && <span>{icon}</span>}
      {title}
    </h4>
    {children}
  </section>
);

const VitalItem = ({ label, value, unit }) => (
  <div className="bg-gray-50 rounded-md p-2 text-center border border-gray-200 text-xs">
    <p className="font-medium text-gray-600">{label}</p>
    <p className="font-bold text-gray-900">
      {value ?? "—"}{" "}
      {unit && (
        <span className="text-xs font-normal text-gray-600">{unit}</span>
      )}
    </p>
  </div>
);

const ExamItem = ({ label, value, fullWidth }) => (
  <div className={fullWidth ? "sm:col-span-2" : ""}>
    <div className="bg-gray-50 rounded-md p-3 border border-gray-200 text-xs">
      <p className="font-semibold text-gray-600 uppercase">{label}</p>
      <p className="mt-1 text-gray-800 whitespace-pre-wrap">{value || "—"}</p>
    </div>
  </div>
);

const EmptyState = ({ message }) => (
  <p className="text-xs text-gray-500 italic py-2 text-center bg-gray-50 rounded border border-dashed border-gray-300">
    {message}
  </p>
);

export default VisitPad;
