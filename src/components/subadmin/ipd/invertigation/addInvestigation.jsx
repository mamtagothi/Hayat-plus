import { IoMdArrowRoundBack } from "react-icons/io";
import {
  FaCalendarAlt,
  FaTint,
  FaMicroscope,
  FaVial,
  FaChartLine,
} from "react-icons/fa";
import { useDispatch } from "react-redux";
import useInvestigationVM from "../../../../viewmodels/sub admin/useInvestigationVM.js";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";

function AddInvestigation({ onBack, mode, index }) {
  const dispatch = useDispatch();
  const { valueOfInputFields, postReq, patchReq } = useInvestigationVM();
  const { currentPatient, changeStatus, setCurrentPatient } = useIpdVM();

  console.log(valueOfInputFields, "data of the value");

  const handleForm = async () => {
    if (mode === "edit") {
      const res = await patchReq(currentPatient.id, index);
      console.log(res, "this is the res");
      if (res.payload) {
        setCurrentPatient(res.payload);
        changeStatus();
        onBack();
      }
    } else {
      const res = await postReq(currentPatient.id);
      console.log(res, "this is the res");
      if (res.payload) {
        setCurrentPatient(res.payload);
        changeStatus();
        onBack();
      }
    }
  };

  const fields = [
    {
      label: "Date & Time *",
      icon: <FaCalendarAlt />,
      placeholder: "Date & Time (dd/MM/yyyy hh:mm)",
      name: "date_time",
    },
    {
      label: "Hemoglobin (HB)",
      icon: <FaTint />,
      placeholder: "HB",
      name: "HB",
    },
    {
      label: "White Blood Cells (WBC)",
      icon: <FaMicroscope />,
      placeholder: "WBC",
      name: "WBC",
    },
    {
      label: "Platelet Count",
      icon: <FaTint />,
      placeholder: "Platelet",
      name: "platlet",
    },
    {
      label: "C-Reactive Protein (CRP)",
      icon: <FaVial />,
      placeholder: "CRP",
      name: "CRP",
    },
    {
      label: "Erythrocyte Sedimentation Rate (ESR)",
      icon: <FaChartLine />,
      placeholder: "ESR",
      name: "ESR",
    },
    {
      label: "Urea",
      icon: <FaChartLine />,
      placeholder: "UREA",
      name: "urea",
    },
    {
      label: "Creatinine",
      icon: <FaChartLine />,
      placeholder: "CREATININE",
      name: "creatinine",
    },
    { name: "SGOT" },
    { name: "SGPT" },
    { name: "urine" },
    { name: "direct" },
    { name: "bilirubin_total" },
  ];

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center w-full max-w-full gap-4 sticky top-0 bg-gray-100 z-10 py-4 rounded-lg shadow-sm">
        <button
          type="button"
          onClick={onBack}
          className="p-2 text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">
          Add Investigation Chart
        </h2>
      </div>

      {/* Form Card */}
      <div className="mt-6 w-full max-w-full bg-white rounded-2xl shadow-md p-6 space-y-5">
        {fields.map((field, index) => (
          <div key={index} className="flex flex-col">
            <label className="font-semibold text-gray-700 mb-1">
              {field.label}
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-400 transition">
              <span className="text-blue-500 text-lg mr-2">{field.icon}</span>
              <input
                type={field.name === "date_time" ? "datetime-local" : "text"}
                value={
                  field.name === "date_time"
                    ? valueOfInputFields[field.name]
                      ? new Date(valueOfInputFields[field.name])
                          .toISOString()
                          .slice(0, 16) // ✅ trims to 'YYYY-MM-DDTHH:mm'
                      : ""
                    : valueOfInputFields[field.name] || ""
                }
                onChange={(e) => {
                  dispatch({
                    type: "investigation/handleChange",
                    payload: { name: field.name, value: e.target.value },
                  });
                }}
                placeholder={field.placeholder}
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
            </div>
          </div>
        ))}
        <button
          onClick={handleForm}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium shadow"
        >
          {mode === "edit"
            ? "Edit Investigation Chart"
            : "Add Investigation Chart"}
        </button>
      </div>
    </div>
  );
}

export default AddInvestigation;
