import { IoMdArrowRoundBack } from "react-icons/io";
import { useEffect, useRef } from "react";

function VisitPad({ onBack, patient }) {
  const visitRefs = useRef({});

  // Scroll to specific visit when date is clicked
  const scrollToVisit = (visitId) => {
    if (visitRefs.current[visitId]) {
      visitRefs.current[visitId].scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      // year: 'numeric'
    });
  };

  // Get all visits including current data
  const getAllVisits = () => {
    const currentVisit = {
      id: 'current',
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
      past_history: patient.past_history || []
    };

    return [currentVisit, ...(patient.visits || [])];
  };

  const visits = getAllVisits();

  // Set ref for each visit
  useEffect(() => {
    visits.forEach(visit => {
      if (visit.id && !visitRefs.current[visit.id]) {
        visitRefs.current[visit.id] = document.getElementById(`visit-${visit.id}`);
      }
    });
  }, [visits]);

  return (
    <div className="p-3 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 sticky top-0 bg-white z-10 py-4 px-3 border-b print:hidden">
        <button
          type="button"
          onClick={onBack}
          className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Visit Pad</h2>
      </div>

      {/* Patient Info */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mx-3 my-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Patient Name</label>
            <p className="text-gray-900 font-semibold">{patient.patient_name}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Age</label>
            <p className="text-gray-900 font-semibold">{patient.age} years</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Gender</label>
            <p className="text-gray-900 font-semibold capitalize">{patient.gender}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Mobile</label>
            <p className="text-gray-900 font-semibold">{patient.mobile_no}</p>
          </div>
        </div>
      </div>

      <div className="flex">
  
      {/* Visit Dates Navigation */}
      <div className="mx-3 mb-6 fixed">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Visit Dates</h3>
        <div className="flex flex-wrap gap-2 w-min">
          {visits.map((visit, index) => (
            <button
              key={visit.id || index}
              onClick={() => scrollToVisit(visit.id || index)}
              className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
            >
              {formatDate(visit.datetime)}
            </button>
          ))}
        </div>
      </div>

      {/* Visits List */}
      <div className="space-y-6 mx-3">
        {visits.map((visit, index) => (
          <div
            key={visit.id || index}
            id={`visit-${visit.id || index}`}
            ref={el => visitRefs.current[visit.id || index] = el}
            className="bg-white rounded-lg shadow-sm border overflow-hidden"
          >
            {/* Visit Header */}
            <div className="bg-blue-50 px-6 py-4 border-b">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-blue-800">
                  {formatDate(visit.datetime)}
                </h3>
                {visit.doctor_data && (
                  <span className="text-sm text-gray-600">
                    By: {visit.doctor_data.doctor_name}
                  </span>
                )}
              </div>
            </div>

            {/* Visit Content */}
            <div className="p-6 space-y-6">
              {/* Chief Complaints */}
              <Section title="Chief Complaints">
                {visit.chief_complaints && visit.chief_complaints.length > 0 ? (
                  <div className="space-y-2">
                    {visit.chief_complaints.map((complaint, idx) => (
                      <div key={idx} className="flex justify-between items-start">
                        <span className="font-medium text-gray-700">
                          {complaint.complaints_data?.name}
                        </span>
                        <span className="text-sm text-gray-500 ml-4">
                          {complaint.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No chief complaints recorded</p>
                )}
              </Section>

              {/* Vitals */}
              <Section title="Vitals">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <VitalItem label="BP" value={visit.vitals?.BP} />
                  <VitalItem label="Pulse Rate" value={visit.vitals?.PR} />
                  <VitalItem label="SPO2" value={visit.vitals?.SPO} />
                  <VitalItem label="Temperature" value={visit.vitals?.Temp} />
                  <VitalItem label="Sugar" value={visit.vitals?.Sugar} />
                  <VitalItem label="Weight" value={visit.vitals?.Weight} />
                </div>
              </Section>

              {/* Examination */}
              <Section title="Examination">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              {/* Rx - Medicine Prescription */}
              <Section title="Rx">
                {visit.given_medicine && visit.given_medicine.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 px-4 py-2 text-left">#</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Medicine</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Dosage</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">When</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Frequency</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Qty</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visit.given_medicine.map((medicine, idx) => (
                          <tr key={idx} className="hover:bg-gray-50">
                            <td className="border border-gray-300 px-4 py-2">{idx + 1}</td>
                            <td className="border border-gray-300 px-4 py-2">
                              {medicine.medicine_data?.medicine_type || 'TAB.'}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              {medicine.medicine_data?.medicine_name || 
                               medicine.medicine_data?.composition}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              {medicine.doses}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              {medicine.intake_type}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              {/* Frequency can be calculated from doses if needed */}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              {medicine.quantity}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No medicines prescribed</p>
                )}
              </Section>

              {/* Diagnosis Details */}
              <Section title="Diagnosis Details">
                {visit.diagnosis_detail && visit.diagnosis_detail.length > 0 ? (
                  <div className="space-y-2">
                    {visit.diagnosis_detail.map((diagnosis, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="font-medium text-gray-700">
                          {diagnosis.diagnosis_data?.diagnosis_name}
                        </span>
                        {diagnosis.duration && (
                          <span className="text-sm text-gray-500">
                            {diagnosis.duration}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No diagnosis details recorded</p>
                )}
              </Section>

              {/* Advice */}
              <Section title="Advice">
                {visit.adviced && visit.adviced.length > 0 ? (
                  <div className="space-y-2">
                    {visit.adviced.map((advice, idx) => (
                      <div key={idx} className="text-gray-700">
                        {advice.opinion_details_data?.opinion_name}
                        {advice.datetime && (
                          <span className="text-sm text-gray-500 ml-2">
                            ({new Date(advice.datetime).toLocaleString()})
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No advice given</p>
                )}
              </Section>

              {/* Next Visit */}
              <Section title="Next Visit">
                {visit.nextVisit && visit.nextVisit.length > 0 ? (
                  <div className="space-y-2">
                    {visit.nextVisit.map((next, idx) => (
                      <div key={idx} className="text-gray-700">
                        <span className="font-medium">{next.visit}</span>
                        {next.datetime && (
                          <span className="text-sm text-gray-500 ml-2">
                            ({new Date(next.datetime).toLocaleString()})
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No next visit scheduled</p>
                )}
              </Section>

              {/* Suggested Diet */}
              <Section title="Suggested Diet">
                {visit.suggested_diet && visit.suggested_diet.length > 0 ? (
                  <div className="space-y-2">
                    {visit.suggested_diet.map((diet, idx) => (
                      <div key={idx} className="text-gray-700">
                        {diet.name}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No diet suggestions</p>
                )}
              </Section>

              {/* Past History */}
              <Section title="Past History">
                {visit.past_history && visit.past_history.length > 0 ? (
                  <div className="space-y-2">
                    {visit.past_history.map((history, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="font-medium text-gray-700">
                          {history.past_history_data?.name}
                        </span>
                        {history.duration && (
                          <span className="text-sm text-gray-500">
                            {history.duration}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No past history recorded</p>
                )}
              </Section>

              {/* Notes */}
              <Section title="Notes">
                {visit.Note && visit.Note.length > 0 ? (
                  <div className="space-y-2">
                    {visit.Note.map((note, idx) => (
                      <div key={idx} className="text-gray-700">
                        {note.opinion_details_data?.opinion_name}
                        {note.datetime && (
                          <span className="text-sm text-gray-500 ml-2">
                            ({new Date(note.datetime).toLocaleString()})
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No notes recorded</p>
                )}
              </Section>
            </div>
          </div>
        ))}
      </div>

      </div>

    </div>
  );
}

// Reusable Section Component
function Section({ title, children }) {
  return (
    <div>
      <h4 className="text-md font-semibold text-gray-800 mb-3 border-b pb-2">
        {title}
      </h4>
      {children}
    </div>
  );
}

// Reusable Vital Item Component
function VitalItem({ label, value }) {
  return (
    <div className="text-center">
      <label className="block text-sm font-medium text-gray-600 mb-1">
        {label}
      </label>
      <div className="bg-gray-50 rounded-lg p-2 border">
        <span className="text-gray-900 font-semibold">
          {value || '--'}
        </span>
      </div>
    </div>
  );
}

// Reusable Examination Item Component
function ExamItem({ label, value, fullWidth = false }) {
  return (
    <div className={fullWidth ? 'col-span-2' : ''}>
      <label className="block text-sm font-medium text-gray-600 mb-1">
        {label}
      </label>
      <div className="bg-gray-50 rounded-lg p-3 border min-h-[44px]">
        <span className="text-gray-900">
          {value || '--'}
        </span>
      </div>
    </div>
  );
}

export default VisitPad;