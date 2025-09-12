import { IoMdArrowRoundBack } from "react-icons/io";
import { FaTrash, FaEdit } from "react-icons/fa";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import { useEffect, useState } from "react";
import Loader from "../../../Loader.jsx";
import AddTreatmentForm from "./addTreatmentForm.jsx";

function TreatmentInfo({ onBack }) {
  const { changeStatus, currentPatient, patients } = useIpdVM();
  const [view, setView] = useState(false);

  const patient = patients.find((p) => p.id === currentPatient?.id);
  const [treatmentList, setTreatmentList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editableMedicineData, setEditableMedicineData] = useState(null);

  console.log(editableMedicineData, "edit data");
  

  useEffect(() => {
    setTreatmentList(patient?.treatment_chart || []);
  }, [patient]);

  if (!patient) return <Loader />;

  // Collect unique dates from treatment_chart
  const allDates = [
    ...new Set(treatmentList.map((t) => t.date_time.split("T")[0])),
  ].sort();

  const groupByMedicine = (treatments) => {
    const grouped = {};
    treatments.forEach((t, i) => {
      const medName = t.medicine_data?.medicine_name || "Unknown";
      const date = t.date_time.split("T")[0];

      if (!grouped[medName]) grouped[medName] = {};
      if (!grouped[medName][date]) grouped[medName][date] = [];

      const entry = { ...t, index: i }; // ✅ copy + add index safely
      grouped[medName][date].push(entry);
    });
    return grouped;
  };

  // Grouped by medicine
  const grouped = groupByMedicine(treatmentList);
  const medicines = Object.keys(grouped);

  const handleDelete = async (i) => {
    const permision = window.confirm(
      "Sure you want to delete this medicine treatment"
    );

    if (permision) {
      const res = await fetch(
        `https://hayatplus.pythonanywhere.com/ipd_update/${currentPatient?.id}/treatment_chart/${i}/`,
        {
          method: "DELETE",
        }
      );

      if (res.ok) {
        changeStatus();
      } else {
        alert("gettting issues in delete");
      }
    }
  };

  const formatDate = (isoDate) => {
      const [day, month, year] = isoDate.split("-");
      return `${year}-${month}-${day}`; // DD-MM-YYYY
    };

  return (
    <>
      {view && <AddTreatmentForm onBack={() => setView(false)} />}
      {view && isEditing && (
        <AddTreatmentForm
          onBack={() => {setView(false); setIsEditing(false);}}
          editableMedicineData={editableMedicineData}
          isEditing={isEditing}
        />
      )}
      <div className="p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
          <button
            type="button"
            onClick={() => {
              onBack();
              changeStatus();
            }}
            className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
          >
            <IoMdArrowRoundBack className="text-2xl" />
          </button>
          <h2 className="text-xl md:text-2xl font-bold">Treatment Chart</h2>
        </div>

        {/* Patient Info */}
        <div className="bg-white rounded-2xl shadow p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Patient Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm md:text-base">
            <p>
              <span className="font-semibold">Name: </span>
              {patient.patient_name}
            </p>
            <p>
              <span className="font-semibold">Age: </span>
              {patient.age} yrs
            </p>
            <p>
              <span className="font-semibold">Gender: </span>
              {patient.gender}
            </p>
            <p>
              <span className="font-semibold">Bed: </span>
              {patient.bed_data?.bed_number}
            </p>
            <p>
              <span className="font-semibold">Doctor: </span>
              {patient.doctor_data?.doctor_name}
            </p>
            <p>
              <span className="font-semibold">Admission: </span>
              {patient.datetime_admission}
            </p>
            <p>
              <span className="font-semibold">Discharge: </span>
              {patient.datetime_discharge || "-"}
            </p>
            <p>
              <span className="font-semibold">Address: </span>
              {patient.address}
            </p>
            <p>
              <span className="font-semibold">Mobile: </span>
              {patient.mobile}
            </p>
          </div>
        </div>

        {/* Treatment Matrix Table */}
        <div className="bg-white shadow mt-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-blue-50">
                <th className="border p-2">Sr No</th>
                <th className="border p-2">Medicine</th>
                {allDates.map((date, idx) => (
                  <th key={idx} className="border p-2 text-center">
                    {date}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {medicines.length > 0 ? (
                medicines.map((medName, idx) => (
                  <tr key={medName}>
                    <td className="border p-2 text-center">{idx + 1}</td>
                    <td className="border p-2">{medName}</td>
                    {allDates.map((date) => {
                      const entries = grouped[medName][date];
                      return (
                        <td key={date} className="border p-2 text-center">
                          {entries && entries.length > 0 ? (
                            <div className="flex flex-col items-center gap-1">
                              {entries.map((entry, i) => (
                                <div
                                  key={i}
                                  className="flex flex-col items-center"
                                >
                                  <span>{entry.dosage}</span>
                                  <div className="flex gap-2 text-xs">
                                    <button
                                      className="text-blue-500 hover:text-blue-700 cursor-pointer"
                                      onClick={() => {
                                        setEditableMedicineData({
                                          medicine_data: entry.medicine_data.medicine_name,
                                          dosage: entry.dosage,
                                          date_time: formatDate(entry.date_time),
                                          index: entry.index
                                        });
                                        setView(true)
                                        setIsEditing(true)
                                        console.log(entry, "entry data");
                                        
                                      }}
                                    >
                                      <FaEdit />
                                    </button>
                                    <button
                                      className="text-red-500 hover:text-red-700 cursor-pointer"
                                      onClick={() => handleDelete(entry.index)}
                                    >
                                      <FaTrash />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            "-"
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={allDates.length + 2}
                    className="border p-4 text-center text-gray-500"
                  >
                    No treatment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          <button
            onClick={() => setView(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            Add Treatment
          </button>
        </div>
      </div>
    </>
  );
}

export default TreatmentInfo;
