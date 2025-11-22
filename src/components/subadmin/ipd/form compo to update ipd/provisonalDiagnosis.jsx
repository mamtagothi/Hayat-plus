import { useState } from "react";
import useDiagnosisVM from "../../../../viewmodels/sub admin/useDiagnosisVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import InputField from "../../input";
import { AiOutlineDelete } from "react-icons/ai";
import { FiChevronDown, FiChevronUp, FiTrash2 } from "react-icons/fi";
import useDischargeIpdVM from "../../../../viewmodels/sub admin/useDischargeIpdVM";

function ProvisonalDiagnosis({ mode }) {
  const [diagnosisInput, setDiagnosisInput] = useState("");
  const { diagnosisList } = useDiagnosisVM();
  const {
    existingProvisonalDiagnosis,
    addToArray,
    removeToArray,
    patchReqFormData,
    currentPatient,
    delteIpdOtherService,
  } = useIpdVM();
  const {
    addToArray: addDiagnosisDis,
    patchReqFormData: recentlyAddedDis,
    removeToArray: removeRecentlyAdded,
  } = useDischargeIpdVM();
  const [formDiagnosis, setFormDiagnosis] = useState({
    diagnosis_data: "",
    numberOfDays: "",
    durationUnit: "",
  });

  const [showTaken, setShowTaken] = useState(false);

  const handleChangeDiagnosis = (e) => {
    const { name, value } = e.target;

    setDiagnosisInput(value);

    // Find the full object by name
    const selected = diagnosisList.find(
      (data) => data.diagnosis_name === value
    );

    // If match found, store ID, else store as-is (e.g. user typing)
    setFormDiagnosis((prev) => ({
      ...prev,
      [name]: selected ? selected.id : value,
    }));
  };

  const handleAddDiagnosis = () => {
    const diagonsisIdToAdd = parseInt(formDiagnosis.diagnosis_data);

    const isDuplicate = patchReqFormData.provisional_diagnosis.some(
      (data) => diagonsisIdToAdd === data.diagnosis_data
    );

    if (isDuplicate) {
      alert("can not add duplicate data");
      return;
    }

    if (!formDiagnosis.diagnosis_data) {
      alert("not able to add the data");
      return;
    }

    if (mode === "ipd") {
      const entry = {
        diagnosis_data: parseInt(formDiagnosis.diagnosis_data),
      };

      addToArray(entry, "provisional_diagnosis");
    }

    if (mode === "discharge") {
      const entry = {
        diagnosis_data: parseInt(formDiagnosis.diagnosis_data),
      };

      addDiagnosisDis(entry, "diagnosis");
    }

    setFormDiagnosis({
      diagnosis_data: "",
      numberOfDays: "",
      durationUnit: "",
    });
    setDiagnosisInput("");
  };

  return (
    <>
      <h3 className="m-0 font-semibold mb-1">Diagnosis Details</h3>
      <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
        {/* <div className="flex justify-between items-center border-b pb-2 mb-4">
                  </div> */}
        <div className="flex items-end gap-3">
          {/* Diagnosis Input */}
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Diagnosis
            </label>
            <InputField
              name="diagnosis_data"
              placeholder="e.g., Sepsis"
              value={diagnosisInput}
              onChange={handleChangeDiagnosis}
              list="diagnosis-options"
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
            />
            <datalist id="diagnosis-options">
              {diagnosisList.map((d) => (
                <option key={d.id} value={d.diagnosis_name} />
              ))}
            </datalist>
          </div>

          {/* Add Button */}
          <div>
            <button
              type="button"
              onClick={handleAddDiagnosis}
              className="min-w-[140px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
            >
              + Add Diagnosis
            </button>
          </div>
        </div>

        {(mode === "ipd"
          ? patchReqFormData.provisional_diagnosis
          : recentlyAddedDis.diagnosis
        ).length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-green-700 mb-2">
              Recently Added
            </h4>
            <ul className="space-y-2">
              {(mode === "ipd"
                ? patchReqFormData.provisional_diagnosis
                : recentlyAddedDis.diagnosis
              ).map((item, idx) => {
                const name =
                  diagnosisList.find((d) => d.id === item.diagnosis_data)
                    ?.diagnosis_name || item.diagnosis_data;

                return (
                  <li
                    key={idx}
                    className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition px-3 py-1.5 rounded-lg border border-green-200 text-sm"
                  >
                    <span className="text-gray-800">{name}</span>
                    <button
                      onClick={() => {
                        mode === "ipd"
                          ? removeToArray(idx, "provisional_diagnosis")
                          : removeRecentlyAdded(idx, "diagnosis");
                      }}
                      className="text-red-500 hover:text-red-600 transition"
                      type="button"
                    >
                      <AiOutlineDelete size={16} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Toggleable Taken Section */}
        <div>
          <button
            onClick={() => setShowTaken((prev) => !prev)}
            type="button"
            className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-800 mt-4"
          >
            <span>Previously Submitted</span>
            {showTaken ? (
              <FiChevronUp className="text-lg" />
            ) : (
              <FiChevronDown className="text-lg" />
            )}
          </button>

          {showTaken && (
            <>
              {existingProvisonalDiagnosis.length > 0 && (
                <div className="mt-4">
                  <ul className="space-y-2">
                    {existingProvisonalDiagnosis.map((item, idx) => {
                      const diagnosisId =
                        typeof item.diagnosis_data === "object"
                          ? item.diagnosis_data.id
                          : item.diagnosis_data;

                      const name =
                        diagnosisList.find((d) => d.id === diagnosisId)
                          ?.diagnosis_name ??
                        (typeof item.diagnosis_data === "string"
                          ? item.diagnosis_data
                          : "Unknown");

                      return (
                        <li
                          key={idx}
                          className="bg-gray-50 flex items-center justify-between hover:bg-gray-100 transition px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700"
                        >
                          {name}{" "}
                          <FiTrash2
                            className="cursor-pointer"
                            onClick={() =>
                              delteIpdOtherService(
                                currentPatient.id,
                                idx,
                                "provisional_diagnosis"
                              )
                            }
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default ProvisonalDiagnosis;
