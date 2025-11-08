import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx";
import { FiTrash2, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useDispatch } from "react-redux";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";

function ExaminationSection({
  title,
  // allStaff,
  fields,
  updateFunction,
  existingData,
  commonStaff,
  mode,
  handleAddClick,
  handleDeleteClick,
  id,
  name,
  handleRemoveClick
}) {
  const [formData, setFormData] = useState(
    Object.fromEntries(fields.map((f) => [f.name, ""]))
  );
  const [showTaken, setShowTaken] = useState(false);
  const dispatch = useDispatch();
  const { patchReqFormData } = useIpdVM();

  console.log(patchReqFormData[name], "added data by the user");

  const formatIndianDate = () => {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, "0");
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const year = now.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (mode === "daily_round") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      dispatch({
        type: "DailyRound/addDataTodaily_examinationPayload",
        payload: { name, value },
      });
    } else {
      setFormData((prev) => {
        const updated = {
          ...prev,
          [name]: value,
          staff_data: commonStaff || "",
        };

        if (updated.staff_data) {
          const entry = {
            ...updated,
            staff_data: parseInt(updated.staff_data),
            date_time: formatIndianDate(),
          };
          updateFunction(entry);
        }

        return updated;
      });
    }
  };

  return (
    <div>
      {/* Section Heading */}
      <h3 className="font-semibold mb-1">{title}</h3>
      {/* Container */}
      <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-200">
        {/* Input Row */}
        <div className="flex flex-wrap md:flex-nowrap gap-4 items-end mb-4 bg-white p-4 rounded-xl">
          {/* Staff Select */}
          {/* <div className="w-full md:w-48 hidden">
    <label className="text-xs font-medium text-gray-600 mb-1 block">
      Staff
    </label>
    <select
      type="hidden"
      value={formData.staff_data}
      onChange={handleChange}
      required={true}
      name="staff_data"
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
    >
      <option value="">Select Staff</option>
      {allStaff?.map((staff) => (
        <option key={staff.id} value={staff.id}>
          {staff.staff_name}
        </option>
      ))}
    </select>
  </div> */}

          {/* Dynamic Fields */}
          {fields.map((field) => (
            <div className="w-full md:w-40" key={field.name}>
              <label className="text-xs font-medium text-gray-600 mb-1 block">
                {field.label}
              </label>
              <InputField
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
          ))}
          {mode === "ipd" && (
            <button
              onClick={() => {
                handleAddClick(formData);
                setFormData(
                  Object.fromEntries(fields.map((f) => [f.name, ""]))
                );
              }}
              type="button"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
            >
              Add
            </button>
          )}
        </div>

        {/* ✅ To Be Submitted Section */}
        {mode === "ipd" && patchReqFormData[name]?.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-green-700 mb-3">
              To Be Submitted
            </h4>

            {patchReqFormData[name].map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-start bg-green-50 hover:bg-green-100 transition p-3 my-2 rounded-xl border border-green-200"
              >
                <div>
                  <p className="text-xs text-green-900 mb-1">
                    <strong>Date:</strong>{" "}
                    {item.date_time || formatIndianDate()}
                  </p>
                  <ul className="ml-2 text-xs text-green-900 space-y-1 flex flex-wrap gap-x-3">
                    {fields.map((f) => (
                      <li key={f.name}>
                        <strong>{f.label}:</strong> {item[f.name] || "—"}
                      </li>
                    ))}
                  </ul>
                </div>

                <FiTrash2
                  className="text-red-500 cursor-pointer hover:text-red-600 transition text-sm mt-1"
                  onClick={() => {
                    mode === "ipd"
                      ? handleRemoveClick(i, name)
                      : dispatch({
                          type: "DailyRound/removeFromExaminationPayload",
                          payload: i,
                        });
                  }}
                  title="Remove this entry"
                />
              </div>
            ))}
          </div>
        )}

        {/* Toggleable Taken Section */}
        <div className={`${mode === "daily_round" ? "hidden" : ""}`}>
          <button
            onClick={() => setShowTaken((prev) => !prev)}
            type="button"
            className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-800 mb-3"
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
              {existingData?.length === 0 ? (
                <p className="text-sm text-gray-500 ml-1">
                  No records available.
                </p>
              ) : (
                existingData.map((item, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 hover:shadow transition"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-xs text-gray-700 mb-1">
                          <strong>Date:</strong> {item.date_time}
                        </p>
                        {/* <p className="text-xs text-gray-700">
                          <strong>Staff:</strong>{" "}
                          {item.staff_data?.staff_name ||
                            `ID: ${item.staff_data?.id}`}
                        </p> */}
                      </div>
                      <FiTrash2
                        className="text-gray-400 cursor-pointer"
                        title="Cannot delete existing entry"
                        onClick={() => handleDeleteClick(id, i, name)}
                      />
                    </div>

                    <ul className="ml-2 text-xs text-gray-800 space-y-2 flex">
                      {fields.map((f) => (
                        <li key={f.name} className="pl-2">
                          <strong>{f.label}:</strong> {item[f.name]}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ExaminationSection;
