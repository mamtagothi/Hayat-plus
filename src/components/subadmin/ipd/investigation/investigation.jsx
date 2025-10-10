import { useState } from "react";
import { IoChevronDown, IoChevronUp, IoAdd } from "react-icons/io5";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { FaPen } from "react-icons/fa";
import AddInvestigation from "./addInvestigation.jsx";
import { useDispatch } from "react-redux";
import { deleteInvestigation } from "../../../../models/sub admin/ipd slice/investigationSlice.js";
import useInvestigationVM from "../../../../viewmodels/sub admin/useInvestigationVM.js";

const InvestigationChart = ({ onBack }) => {
  const [showDetails, setShowDetails] = useState(false);
  const { currentPatient, changeStatus } = useIpdVM();
  const [view, setView] = useState("list");
  const dispatch = useDispatch();
  const { resetFieldsOfForm } = useInvestigationVM()
  const [index, setIndex] = useState(null);

  const {
    patient_name,
    age,
    gender,
    address,
    mobile,
    sr_no,
    datetime_admission,
    bed_data,
    doctor_data,
    investigation_chart = [],
  } = currentPatient || {};

  const handleDelete = (id, i) => {
    const comformation = window.confirm(
      "Are you sure you want to delete this  investigation chart"
    );
  if (comformation) {
    dispatch(deleteInvestigation({ id, idx: i }))
      .unwrap()
      .then(() => {
        dispatch({type: "ipd/removeInvestigation", payload: i}); // 👈 remove from currentItem in Redux
        changeStatus();
      })
      .catch((err) => console.error("Delete failed:", err));
  }
  };

  const handleEdit = (data) => {
    console.log(data, "editable data");
    dispatch({ type: "investigation/setEditableData", payload: data });
  };

  if (view === "add")
    return <AddInvestigation onBack={() => setView("list")} />;

  if (view === "edit")
    return <AddInvestigation onBack={() => setView("list")} mode="edit" index={index}/>;

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
        <button
          type="button"
          onClick={onBack}
          className="p-2 text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">Investigation Chart</h2>
      </div>
      {/* Patient Info Card */}
      <div className="bg-white shadow-md rounded-2xl p-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {patient_name}
            </h2>
            <p className="text-gray-600 text-sm">
              {age} yrs | {gender}
            </p>
          </div>
          <div className="mt-2 sm:mt-0 text-sm text-gray-600">
            <p>
              <span className="font-medium">Bed:</span> {bed_data?.name}{" "}
              {bed_data?.bed_number}
            </p>
            <p>
              <span className="font-medium">Doctor:</span>{" "}
              {doctor_data?.doctor_name}
            </p>
          </div>
        </div>

        {/* Collapsible Details */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full mt-3 flex items-center justify-between text-gray-700 border-t pt-2"
        >
          <span className="font-medium text-sm">More Details</span>
          {showDetails ? <IoChevronUp /> : <IoChevronDown />}
        </button>

        {showDetails && (
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
            <p>
              <span className="font-medium">IPD ID:</span> {currentPatient?.id}
            </p>
            <p>
              <span className="font-medium">SR No:</span> {sr_no}
            </p>
            <p>
              <span className="font-medium">Admission:</span>{" "}
              {datetime_admission}
            </p>
            <p>
              <span className="font-medium">Address:</span> {address}
            </p>
            <p>
              <span className="font-medium">Mobile:</span> {mobile}
            </p>
            <p>
              <span className="font-medium">Specialization:</span>{" "}
              {doctor_data?.specialization_id?.specialization_name}
            </p>
          </div>
        )}
      </div>

      {/* Investigation Chart */}
      <div className="bg-white shadow-md rounded-2xl p-4 relative">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Investigation Chart
        </h3>

        {investigation_chart.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-2 px-3 text-left">Date</th>
                  <th className="py-2 px-3 text-left">HB</th>
                  <th className="py-2 px-3 text-left">WBC</th>
                  <th className="py-2 px-3 text-left">Platelet</th>
                  <th className="py-2 px-3 text-left">CRP</th>
                  <th className="py-2 px-3 text-left">ESR</th>
                  <th className="py-2 px-3 text-left">Urea</th>
                  <th className="py-2 px-3 text-left">Creatinine</th>
                  <th className="py-2 px-3 text-left">Bilirubin</th>
                  <th className="py-2 px-3 text-left">SGOT</th>
                  <th className="py-2 px-3 text-left">SGPT</th>
                  <th className="py-2 px-3 text-left">Urine</th>
                  <th className="py-2 px-3 text-left">Direct</th>
                  <th className="py-2 px-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {investigation_chart.map((inv, i) => (
                  <tr
                    key={i}
                    className="border-t border-gray-200 hover:bg-gray-50"
                  >
                    <td className="py-2 px-3">{inv.date_time || "-"}</td>
                    <td className="py-2 px-3">{inv.HB || "-"}</td>
                    <td className="py-2 px-3">{inv.WBC || "-"}</td>
                    <td className="py-2 px-3">{inv.platlet || "-"}</td>
                    <td className="py-2 px-3">{inv.CRP || "-"}</td>
                    <td className="py-2 px-3">{inv.ESR || "-"}</td>
                    <td className="py-2 px-3">{inv.urea || "-"}</td>
                    <td className="py-2 px-3">{inv.creatinine || "-"}</td>
                    <td className="py-2 px-3">{inv.bilirubin_total || "-"}</td>
                    <td className="py-2 px-3">{inv.SGOT || "-"}</td>
                    <td className="py-2 px-3">{inv.SGPT || "-"}</td>
                    <td className="py-2 px-3">{inv.urine || "-"}</td>
                    <td className="py-2 px-3">{inv.direct || "-"}</td>
                    <td className="py-2 px-3 flex gap-3">
                      <button
                        className="text-blue-600 cursor-pointer"
                        onClick={() => {
                          handleEdit(inv);
                          setView("edit");
                          setIndex(parseInt(i));
                        }}
                      >
                        <FaPen />
                      </button>
                      <button
                        className="text-red-600 cursor-pointer"
                        onClick={() => handleDelete(currentPatient.id, i)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 text-sm">
            No investigation records found.
          </p>
        )}
      </div>

      {/* Floating Add Button */}
      <button
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        onClick={() => {setView("add"); dispatch({ type: "investigation/setEditableData", payload: resetFieldsOfForm });}}
      >
        <IoAdd size={24} />
      </button>
    </div>
  );
};

export default InvestigationChart;
