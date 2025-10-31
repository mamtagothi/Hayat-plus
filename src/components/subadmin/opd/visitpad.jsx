import { IoMdArrowRoundBack } from "react-icons/io";
import { useEffect, useRef } from "react";
import React from "react";

function VisitPad({ onBack, patient }) {
  const visitRefs = useRef({});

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

  const visits = getAllVisits();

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

  return (
    <div className="p-3 min-h-screen relative">
      {/* === HEADER === */}
      <div className="flex items-center gap-3 sticky top-0 bg-white z-50 py-3 px-2 border-b print:hidden shadow-sm">
        <button
          type="button"
          onClick={onBack}
          className="p-1.5 text-black border border-blue-300 rounded hover:bg-blue-50 transition"
        >
          <IoMdArrowRoundBack className="text-xl" />
        </button>
        <h2 className="text-lg md:text-xl font-bold text-gray-800">
          Visit Pad
        </h2>
      </div>

      {/* === PATIENT INFO CARD (Top Layer) === */}
      <div className="bg-white rounded-lg shadow-md border p-3 mx-3 my-4 sticky top-16 z-40 print:sticky print:top-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div>
            <label className="block text-xs font-medium text-gray-500">
              Patient Name
            </label>
            <p className="font-semibold text-gray-900 truncate">
              {patient.patient_name}
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500">
              Age
            </label>
            <p className="font-semibold text-gray-900">{patient.age} yrs</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500">
              Gender
            </label>
            <p className="font-semibold text-gray-900 capitalize">
              {patient.gender}
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500">
              Mobile
            </label>
            <p className="font-semibold text-gray-900">{patient.mobile_no}</p>
          </div>
        </div>
      </div>

      {/* === MAIN LAYOUT (Visit Dates + Content) === */}
      <div className="flex flex-col lg:flex-row gap-6 mt-20 lg:mt-0 relative z-10">
        {/* === STICKY VISIT DATES SIDEBAR (Desktop) === */}
        <aside className="hidden lg:block w-28 flex-shrink-0">
          <div className="sticky top-28 bg-gray-100 rounded-xl p-3 shadow-sm">
            <h3 className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-3">
              Visit Dates
            </h3>
            <div className="flex flex-col items-center gap-3">
              {visits.map((visit, index) => {
                const dateParts = formatDate(visit.datetime).split(" ");
                return (
                  <React.Fragment key={visit.id || index}>
                    {index !== 0 && (
                      <div className="w-px h-3 bg-gray-300"></div>
                    )}
                    <button
                      onClick={() => scrollToVisit(visit.id || index)}
                      className="w-20 px-2 py-1.5 bg-blue-50 border border-blue-200 rounded-md text-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 cursor-pointer"
                    >
                      <p className="text-blue-700 text-sm font-bold leading-tight">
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
        <main className="flex-1 space-y-8 pb-24 lg:pb-8">
          {visits.map((visit, index) => (
            <article
              key={visit.id || index}
              id={`visit-${visit.id || index}`}
              ref={(el) => (visitRefs.current[visit.id || index] = el)}
              className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden"
            >
              {/* Visit Header */}
              <header className="bg-gradient-to-r from-blue-500 to-blue-600 px-5 py-3 text-white">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                  <h3 className="text-lg font-bold">
                    {formatDate(visit.datetime)}
                  </h3>
                  {visit.doctor_data && (
                    <span className="text-xs opacity-90">
                      By:{" "}
                      <span className="font-medium">
                        {visit.doctor_data.doctor_name}
                      </span>
                    </span>
                  )}
                </div>
              </header>

              {/* Visit Content */}
              <div className="p-5 space-y-6 text-sm">
                {/* Chief Complaints */}
                <Section title="Chief Complaints" icon="Speech bubble">
                  {visit.chief_complaints?.length > 0 ? (
                    <div className="space-y-2">
                      {visit.chief_complaints.map((c, i) => (
                        <div
                          key={i}
                          className="flex flex-wrap justify-between items-center gap-2 p-2.5 bg-gray-50 rounded-md text-sm"
                        >
                          <span className="font-medium text-gray-800">
                            {c.complaints_data?.name}
                          </span>
                          {c.duration && (
                            <span className="text-xs text-gray-600 bg-white px-2 py-0.5 rounded-full">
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
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <ExamItem label="PA" value={visit.examination?.PA} />
                    <ExamItem label="RS" value={visit.examination?.RS} />
                    <ExamItem label="CNS" value={visit.examination?.CNS} />
                    <ExamItem label="CVS" value={visit.examination?.CVS} />
                    <ExamItem
                      label="Others"
                      value={visit.examination?.Others}
                      fullWidth
                    />
                  </div>
                </Section>

                {/* Prescription */}
                <Section title="Prescription" icon="Pill">
                  {visit.given_medicine?.length > 0 ? (
                    <div className="overflow-x-auto rounded-md border border-gray-200">
                      <table className="min-w-full divide-y divide-gray-200 text-xs">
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
                                className="px-3 py-2 text-left font-medium text-gray-600 uppercase tracking-wider"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {visit.given_medicine.map((m, i) => (
                            <tr key={i} className="hover:bg-blue-50">
                              <td className="px-3 py-2">{i + 1}</td>
                              <td className="px-3 py-2 text-gray-600">
                                {m.medicine_data?.medicine_type || "TAB"}
                              </td>
                              <td className="px-3 py-2 font-medium">
                                {m.medicine_data?.medicine_name ||
                                  m.medicine_data?.composition}
                              </td>
                              <td className="px-3 py-2">{m.doses}</td>
                              <td className="px-3 py-2">{m.intake_type}</td>
                              <td className="px-3 py-2 text-gray-600">
                                {m.frequency || "—"}
                              </td>
                              <td className="px-3 py-2 font-medium">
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
                    <div className="space-y-2">
                      {visit.diagnosis_detail.map((d, i) => (
                        <div
                          key={i}
                          className="flex justify-between items-center p-2 bg-amber-50 border border-amber-200 rounded-md text-sm"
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
                    <ul className="space-y-1.5 text-sm">
                      {visit.adviced.map((a, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-green-600 mt-0.5">Check</span>
                          <div>
                            <span className="font-medium">
                              {a.opinion_details_data?.opinion_name}
                            </span>
                            {a.datetime && (
                              <span className="text-xs text-gray-500 ml-1">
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
                    <div className="space-y-2">
                      {visit.nextVisit.map((n, i) => (
                        <div
                          key={i}
                          className="flex justify-between p-2 bg-blue-50 border border-blue-200 rounded-md text-sm"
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {visit.suggested_diet.map((d, i) => (
                        <div
                          key={i}
                          className="p-2 bg-green-50 border border-green-200 rounded-md text-green-800 text-sm font-medium"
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
                    <div className="space-y-2">
                      {visit.past_history.map((h, i) => (
                        <div
                          key={i}
                          className="flex justify-between p-2 bg-purple-50 border border-purple-200 rounded-md text-sm"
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
                    <div className="space-y-2 text-sm">
                      {visit.Note.map((n, i) => (
                        <div
                          key={i}
                          className="p-3 bg-gray-50 border-l-4 border-gray-400 rounded-r-md italic text-gray-700"
                        >
                          {n.opinion_details_data?.opinion_name}
                          {n.datetime && (
                            <p className="text-xs text-gray-500 mt-1">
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
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-30 shadow-lg">
        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide px-2">
          {visits.map((visit, index) => (
            <button
              key={visit.id || index}
              onClick={() => scrollToVisit(visit.id || index)}
              className="px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 rounded-full whitespace-nowrap hover:bg-blue-100 transition"
            >
              {formatDate(visit.datetime)}
            </button>
          ))}
        </div>
      </div>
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
