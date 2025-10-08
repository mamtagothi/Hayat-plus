import { IoMdArrowRoundBack } from "react-icons/io";

function ViewDetails({ patient, onBack }) {
  if (!patient) return <div className="p-4">No patient data available.</div>;

  console.log(patient);

  return (
    <div className="p-6 bg-gray-50 text-gray-800 space-y-8">
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
      <button
        type="button"
        onClick={() => onBack()}
        className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
      >
        <IoMdArrowRoundBack className="text-2xl" />
      </button>
      </div>
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        Patient Details
      </h2>

  {/* General Info */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">
      General Info
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      <p><strong>Name:</strong> {patient.patient_name}</p>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      <p><strong>Address:</strong> {patient.address}</p>
      <p><strong>Mobile:</strong> {patient.mobile}</p>
      <p><strong>Admission:</strong> {patient.datetime_admission}</p>
      <p><strong>Discharge:</strong> {patient.datetime_discharge || "—"}</p>
      <p><strong>SR No:</strong> {patient.sr_no}</p>
    </div>
  </section>

  {/* Bed Info */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Bed Info</h3>
    <p>
      <strong>Bed:</strong> {patient.bed_data?.name} #
      {patient.bed_data?.bed_number} ({patient.bed_data?.status})
    </p>
  </section>

  {/* Doctor Info */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Doctor</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      <p><strong>Name:</strong> {patient.doctor_data?.doctor_name}</p>
      <p><strong>Specialization:</strong> {patient.doctor_data?.specialization_id?.specialization_name}</p>
      <p><strong>Email:</strong> {patient.doctor_data?.email}</p>
      <p><strong>Mobile:</strong> {patient.doctor_data?.mobile_no}</p>
      <p><strong>Address:</strong> {patient.doctor_data?.address}</p>
      <p><strong>Joined:</strong> {patient.doctor_data?.date_of_joining}</p>
    </div>
  </section>

  {/* Past History */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Past History</h3>
    {patient.past_historys?.map((item, index) => (
      <p key={index}>🩺 {item.past_history_data?.name} ({item.duration})</p>
    ))}
  </section>

  {/* Chief Complaints */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Chief Complaints</h3>
    {patient.daily_chief_complaints?.map((day, index) => (
      <div key={index} className="mb-1">
        <p><strong>Staff:</strong> {day.staff_data?.staff_name} ({day.staff_data?.department})</p>
        <p><strong>Complaint:</strong> {day.complaints_data?.name} ({day.duration})</p>
      </div>
    ))}
  </section>

  {/* General Examination */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">General Examination</h3>
    {patient.general_examination?.map((g, index) => (
      <div key={index} className="grid grid-cols-2 gap-2 mb-1">
        <p><strong>BP:</strong> {g.BP}</p>
        <p><strong>RR:</strong> {g.RR}</p>
        <p><strong>SPO2:</strong> {g.SPO2}</p>
        <p><strong>Pulse:</strong> {g.pulse}</p>
        <p><strong>Sugar:</strong> {g.sugar}</p>
        <p><strong>Temp:</strong> {g.temperature}</p>
        <p><strong>Date:</strong> {g.date_time}</p>
        <p><strong>Staff:</strong> {g.staff_data?.staff_name}</p>
      </div>
    ))}
  </section>

  {/* Systemic Examination */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Systemic Examination</h3>
    {patient.systemetic_examination?.map((s, index) => (
      <div key={index} className="grid grid-cols-2 gap-2 mb-1">
        <p><strong>PA:</strong> {s.PA}</p>
        <p><strong>RS:</strong> {s.RS}</p>
        <p><strong>CNS:</strong> {s.CNS}</p>
        <p><strong>CVS:</strong> {s.CVS}</p>
        <p><strong>Date:</strong> {s.date_time}</p>
        <p><strong>Staff:</strong> {s.staff_data?.staff_name}</p>
      </div>
    ))}
  </section>

  {/* Investigation Chart */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Investigation Chart</h3>
    {patient.investigation_chart?.map((inv, index) => (
      <div key={index} className="grid grid-cols-2 gap-2 mb-1">
        <p><strong>HB:</strong> {inv.HB}</p>
        <p><strong>CRP:</strong> {inv.CRP}</p>
        <p><strong>ESR:</strong> {inv.ESR}</p>
        <p><strong>WBC:</strong> {inv.WBC}</p>
        <p><strong>SGOT:</strong> {inv.SGOT}</p>
        <p><strong>SGPT:</strong> {inv.SGPT}</p>
        <p><strong>Platelet:</strong> {inv.platlet}</p>
        <p><strong>Date:</strong> {inv.date_time}</p>
      </div>
    ))}
  </section>

{/* Daily Given Treatment */}
<section className="border rounded bg-white p-3 shadow-sm">
  <h3 className="text-base font-semibold text-gray-700 mb-1">Daily Given Treatment</h3>
  {patient.daily_given_treatment?.map((t, index) => (
    <div key={index} className="mb-1">
      <p>
        <strong>Staff:</strong> {t.staff_id?.staff_name} ({t.staff_id?.department})
      </p>
      {t.given_treatment?.map((g, idx) => (
        <p key={idx}>
          💉 {g.medicine_data?.medicine_name} — {g.dosage} ({g.quantity})
        </p>
      ))}
    </div>
  ))}
</section>


  {/* Payment */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Payment</h3>
    <p><strong>Status:</strong> {patient.payment_details?.status}</p>
    <p><strong>Total:</strong> {patient.payment_details?.total_amount}</p>
    <p><strong>Paid:</strong> {patient.payment_details?.total_paid}</p>
    <p><strong>Unpaid:</strong> {patient.payment_details?.total_unpaid}</p>
    {patient.payment_details?.payments?.map((pay, index) => (
      <p key={index}>💰 {pay.amount} via {pay.payment_mode} (by {pay.staff_data?.staff_name} on {pay.payment_date_time})</p>
    ))}
  </section>

  {/* Referral & Notes */}
  <section className="border rounded bg-white p-3 shadow-sm">
    <h3 className="text-base font-semibold text-gray-700 mb-1">Other Info</h3>
    <p><strong>Referred By:</strong> {patient.referred_by}</p>
    <p><strong>Refer Date:</strong> {patient.date_of_refer}</p>
    <p><strong>Advice:</strong> {patient.advice || "—"}</p>
    <p><strong>Discharge Condition:</strong> {patient.discharge_condition || "—"}</p>
  </section>
</div>

  );
}

export default ViewDetails;
