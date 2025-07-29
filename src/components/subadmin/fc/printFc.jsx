import { FaPrint } from "react-icons/fa";

const PrintFc = ({ patient, onBack }) => {
  const condition = patient.patient_condition || {};
  const handlePrint = () => {
    window.print();
    onBack?.();
  };

  const yesNo = (value) => (value ? "YES" : "NO");

  return (
    <div className="max-w-4xl mx-auto p-4 text-black print:p-0 print:mx-0">
      <div className="border border-black text-sm print:text-xs">
        {/* HEADER */}
        <div className="border-b border-black text-center font-bold p-2 uppercase">
          FITNESS CERTIFICATE
        </div>

        {/* Top row */}
        <div className="grid grid-cols-2 border-b border-black">
          <div className="border-r border-black p-2">
            <strong>REFERRING DOCTOR/HOSPITAL:</strong> {patient.referrer}
          </div>
          <div className="p-2">
            <strong>Date:</strong> {patient.date}
          </div>
        </div>

        {/* Name & Contact */}
        <div className="grid grid-cols-2 border-b border-black">
          <div className="border-r border-black p-2">
            <strong>PATIENT'S NAME:</strong> {patient.patient_name}
          </div>
          <div className="p-2">
            <strong>Age/Sex:</strong> {patient.age}/{patient.gender}
          </div>
        </div>

        <div className="grid grid-cols-2 border-b border-black">
          <div className="border-r border-black p-2">
            <strong>Address:</strong> {patient.address}
          </div>
          <div className="p-2">
            <strong>Mobile:</strong> {patient.mobile_no}
          </div>
        </div>

        {/* Posted for */}
        <div className="border-b border-black p-2 font-bold uppercase">
          Posted For: Alcohol Antabuse Treatment
        </div>

        {/* Complaints */}
        <div className="border-b border-black">
          <div className="font-bold p-2 border-b border-black">COMPLAINTS:</div>
          <div className="grid grid-cols-3 gap-px p-2">
            <div className="border border-black p-1">Chest Pain = NO</div>
            <div className="border border-black p-1">Palpitation = NO</div>
            <div className="border border-black p-1">Breathlessness = NO</div>
            <div className="border border-black p-1">Cough = NO</div>
            <div className="border border-black p-1">Dyspnea on Exertion = NO</div>
            <div className="border border-black p-1">Angina on Exertion = NO</div>
            <div className="border border-black p-1 col-span-3">Prolonged Fever = NO</div>
          </div>
        </div>

        {/* Past History */}
        <div className="border-b border-black">
          <div className="font-bold p-2 border-b border-black">PAST HISTORY OF :</div>
          <div className="grid grid-cols-3 gap-px p-2">
            <div className="border border-black p-1">HTN = NO</div>
            <div className="border border-black p-1">DM = NO</div>
            <div className="border border-black p-1">CAD/CVA = NO</div>
            <div className="border border-black p-1">KOCH = NO</div>
            <div className="border border-black p-1">CKD = NO</div>
            <div className="border border-black p-1">Asthma/COPD = NO</div>
          </div>
        </div>

        {/* Personal H/O */}
        <div className="border-b border-black">
          <div className="font-bold p-2 border-b border-black">PERSONAL H/O:</div>
          <div className="grid grid-cols-3 gap-px p-2">
            <div className="border border-black p-1">Tobacco = YES</div>
            <div className="border border-black p-1">Bidi/Cigarette = YES</div>
            <div className="border border-black p-1">Alcohol = YES</div>
            <div className="border border-black p-1 col-span-2">H/O Hospitalization = NO</div>
            <div className="border border-black p-1">Any Drug Reaction = NO</div>
          </div>
        </div>

        {/* General Examination */}
        <div className="border-b border-black">
          <div className="font-bold p-2 border-b border-black">GENERAL EXAMINATION:</div>
          <div className="grid grid-cols-3 gap-px p-2">
            <div className="border border-black p-1">BP = {condition.blood_pressure || "130/80"}</div>
            <div className="border border-black p-1">Blood Sugar = {condition.blood_sugar || "."}</div>
            <div className="border border-black p-1">Pulse = {condition.pulse || "80"}</div>
            <div className="border border-black p-1 col-span-3">ECG = {condition.ECG || "NORMAL"}</div>
            <div className="border border-black p-1">Temp = {condition.temperature || "AFEBRILE"}</div>
            <div className="border border-black p-1">Pallor = {yesNo(condition.poller)}</div>
            <div className="border border-black p-1">Icterus = {yesNo(condition.icterus)}</div>
            <div className="border border-black p-1">EdemaFeet = {yesNo(condition.edema_feet)}</div>
            <div className="border border-black p-1">LAP = {yesNo(condition.LAP)}</div>
            <div className="border border-black p-1">Clubbing = {yesNo(condition.clubbing)}</div>
            <div className="border border-black p-1">Cyanosis = {yesNo(condition.cyanosis)}</div>
          </div>
        </div>

        {/* Systemic Examination */}
        <div className="border-b border-black">
          <div className="font-bold p-2 border-b border-black">SYSTEMIC EXAMINATION:</div>
          <div className="grid grid-cols-3 gap-px p-2">
            <div className="border border-black p-1">RS = BILATERAL CLEAR</div>
            <div className="border border-black p-1">CVS = S1 , S2 NORMAL</div>
            <div className="border border-black p-1">P/A = SOFT NON TENDER</div>
            <div className="border border-black p-1 col-span-3">CNS = CONSCIOUS</div>
          </div>
        </div>

        {/* Opinion */}
        <div className="p-2 border-b border-black font-semibold">
          OPINION : {patient.Opinion || "CARDIO RESPIRATORY STATUS OF THE PATIENT IS STABLE AND PATIENT IS FIT FOR ALCOHOL ANTABUSE TREATMENT."}
        </div>

        {/* Signature */}
        <div className="text-right p-4 font-semibold">DOCTOR'S SIGNATURE</div>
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
  );
};

export default PrintFc;
