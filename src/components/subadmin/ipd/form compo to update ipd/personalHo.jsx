import { useState } from "react";
import usePersonalHoVm from "../../../../viewmodels/sub admin/usePersonalHoVM.js";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import { AiOutlineDelete } from "react-icons/ai";
import { FiChevronDown, FiChevronUp, FiTrash2 } from "react-icons/fi";

function PersonalHo() {
  const [smoking, setSmoking] = useState(false);
  const [alcohol, setAlcohol] = useState(false);

  const [smokingData, setSmokingData] = useState({ duration: "", status: "" });
  const [alcoholData, setAlcoholData] = useState({ duration: "", status: "" });

  const [condition, setCondition] = useState("");
  const [conditionDuration, setConditionDuration] = useState("");
  const [others, setOthers] = useState("");

  const { allPersonalHo } = usePersonalHoVm();
  const {
    patchReqFormData,
    addToArray,
    removeToArray,
    existingPersonalHO,
    currentPatient,
    delteIpdOtherService,
  } = useIpdVM();

  const [showTaken, setShowTaken] = useState(false);

  // Handle add button
  const handleAdd = () => {
    // If smoking checked
    if (smoking && smokingData.duration) {
      const smokingItem = {
        duration: smokingData.duration,
        "personal_H/O_data": 8, // can map to id if needed
        status: smokingData.status || "",
      };
      addToArray(smokingItem, "personal_H_O");
    }

    // If alcohol checked
    if (alcohol && alcoholData.duration) {
      const alcoholItem = {
        duration: alcoholData.duration,
        "personal_H/O_data": 5, // can map to id if needed
        status: alcoholData.status || "",
      };
      addToArray(alcoholItem, "personal_H_O");
    }

    // If condition entered
    if (condition) {
      const selected = allPersonalHo.find((item) => item.name === condition);
      const conditionItem = {
        duration: conditionDuration,
        "personal_H/O_data": selected ? parseInt(selected.id) : condition, // use id if matched
        other: others || "",
      };
      addToArray(conditionItem, "personal_H_O");
    }

    // Reset inputs
    setCondition("");
    setConditionDuration("");
    setOthers("");
  };

  // Handle uncheck remove
  // const handleUncheck = (type) => {
  //   if (type === "smoking") {
  //     setSmoking(false);
  //     const idx = patchReqFormData.personal_H_O.findIndex(
  //       (item) => item.personal_H_O_data === "smoking"
  //     );
  //     if (idx !== -1) removeToArray(idx, "personal_H_O");
  //   }
  //   if (type === "alcohol") {
  //     setAlcohol(false);
  //     const idx = patchReqFormData.personal_H_O.findIndex(
  //       (item) => item.personal_H_O_data === "alcohol"
  //     );
  //     if (idx !== -1) removeToArray(idx, "personal_H_O");
  //   }
  // };

  return (
    <>
      <h3 className="font-semibold mb-1">Personal H/O</h3>
      <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
        <p className="text-sm font-medium mb-2">Mandatory Fields</p>

        {/* Smoking */}
        {/* <div className="mb-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={smoking}
              onChange={() =>
                smoking ? handleUncheck("smoking") : setSmoking(true)
              }
              className="w-4 h-4"
            />
            Smoking
          </label>

          {smoking && (
            <div className="mt-2 space-y-2 pl-6">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Duration *
                </label>
                <input
                  type="text"
                  list="duration-suggestions-7"
                  value={smokingData.duration}
                  onChange={(e) =>
                    setSmokingData({ ...smokingData, duration: e.target.value })
                  }
                  placeholder="e.g., 2 Years"
                  className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                />
                <datalist id="duration-suggestions-7">
                  {["Day", "Week", "Month", "Year"].map((unit) => {
                    const number = parseInt(smokingData.duration);
                    return !isNaN(number) ? (
                      <option key={unit} value={`${number} ${unit}`} />
                    ) : null;
                  })}
                </datalist>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Status (Optional)
                </label>
                <input
                  type="text"
                  value={smokingData.status}
                  onChange={(e) =>
                    setSmokingData({ ...smokingData, status: e.target.value })
                  }
                  placeholder="e.g., Occasional, Regular"
                  className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          )}
        </div> */}

        {/* Alcohol */}
        {/* <div className="mb-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={alcohol}
              onChange={() =>
                alcohol ? handleUncheck("alcohol") : setAlcohol(true)
              }
              className="w-4 h-4"
            />
            Alcohol
          </label>

          {alcohol && (
            <div className="mt-2 space-y-2 pl-6">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Duration *
                </label>
                <input
                  type="text"
                  list="duration-suggestions-5"
                  value={alcoholData.duration}
                  onChange={(e) =>
                    setAlcoholData({ ...alcoholData, duration: e.target.value })
                  }
                  placeholder="e.g., 3 Years"
                  className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                />
                <datalist id="duration-suggestions-5">
                  {["Day", "Week", "Month", "Year"].map((unit) => {
                    const number = parseInt(alcoholData.duration);
                    return !isNaN(number) ? (
                      <option key={unit} value={`${number} ${unit}`} />
                    ) : null;
                  })}
                </datalist>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Status (Optional)
                </label>
                <input
                  type="text"
                  value={alcoholData.status}
                  onChange={(e) =>
                    setAlcoholData({ ...alcoholData, status: e.target.value })
                  }
                  placeholder="e.g., Social, Regular"
                  className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          )}
        </div> */}

        {/* Other Fields */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Condition
            </label>
            <input
              type="text"
              list="condition-suggestions-57"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              placeholder="e.g., Diabetes"
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
            />
            <datalist id="condition-suggestions-57">
              {allPersonalHo.map((item) => (
                <option key={item.id} value={item.name} />
              ))}
            </datalist>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Duration
            </label>
            <input
              type="text"
              list="duration-suggestions-4"
              value={conditionDuration}
              onChange={(e) => setConditionDuration(e.target.value)}
              placeholder="e.g., 2 Years"
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
            />
            <datalist id="duration-suggestions-4">
              {["Day", "Week", "Month", "Year"].map((unit) => {
                const number = parseInt(conditionDuration);
                return !isNaN(number) ? (
                  <option key={unit} value={`${number} ${unit}`} />
                ) : null;
              })}
            </datalist>
          </div>
        </div>

        <div className="mb-3">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Others
          </label>
          <input
            type="text"
            value={others}
            onChange={(e) => setOthers(e.target.value)}
            placeholder="e.g., Other details (Optional)"
            className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={handleAdd}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
            type="button"
          >
            + Personal HO
          </button>
        </div>

        {/* Show Added Items */}
        {patchReqFormData.personal_H_O.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-green-700 mb-2">
              Added Personal H/O
            </h4>
            <ul className="space-y-2">
              {patchReqFormData.personal_H_O.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between bg-green-50 hover:bg-green-100 transition px-3 py-1.5 rounded-lg border border-green-200 text-sm"
                >
                  <span className="text-gray-800">
                    {allPersonalHo.find(
                      (ho) => ho.id == item[`personal_H/O_data`]
                    )?.name || "Unknown"}{" "}
                    - {item.duration}
                  </span>
                  <button
                    onClick={() => removeToArray(idx, "personal_H_O")}
                    className="text-red-500 hover:text-red-600 transition"
                    type="button"
                  >
                    <AiOutlineDelete size={16} />
                  </button>
                </li>
              ))}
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
              {existingPersonalHO?.length === 0 ? (
                <p className="text-sm text-gray-500 ml-1">
                  No records available.
                </p>
              ) : (
                existingPersonalHO.map((item, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 hover:shadow transition"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm text-gray-700 mb-1">
                          <strong>{item[`personal_H/O_data`]?.name}</strong>
                        </p>
                        <p className="text-xs text-gray-700">{item.duration}</p>
                      </div>
                      <FiTrash2
                        className="text-gray-400 cursor-pointer"
                        title="Cannot delete existing entry"
                        onClick={() =>
                          delteIpdOtherService(
                            currentPatient.id,
                            i,
                            "personal_H_O"
                          )
                        }
                      />
                    </div>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default PersonalHo;
