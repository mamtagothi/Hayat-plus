import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx";
import { FiTrash2 } from "react-icons/fi";

function ExaminationSection({
  title,
  allStaff,
  fields,
  updateFunction,
  existingData,
}) {
  const [formData, setFormData] = useState(
    Object.fromEntries(fields.map((f) => [f.name, ""]).concat([["staff_data", ""]]))
  );

  const formatIndianDate = () => {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, "0");
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const year = now.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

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
  };

  return (
    <>
      <div className="p-2 bg-white shadow rounded flex flex-wrap gap-2 items-center">
        {/* Staff Dropdown */}
        <div className="w-48">
          <select
            value={formData.staff_data}
            onChange={handleChange}
            name="staff_data"
            className="input border px-4 py-2 rounded w-full"
          >
            <option value="">Select Staff</option>
            {allStaff?.map((staff) => (
              <option key={staff.id} value={staff.id}>
                {staff.staff_name}
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic Fields */}
        {fields.map((field) => (
          <div className="w-40" key={field.name}>
            <InputField
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              label={field.label}
            />
          </div>
        ))}
      </div>

      {/* List of Entries */}
      <div className="mt-4">
        <h4 className="font-semibold">{title} Taken:</h4>

        {existingData?.length === 0 ? (
          <p className="text-sm text-gray-500">No records available.</p>
        ) : (
          existingData.map((item, i) => (
            <div
              key={i}
              className="bg-green-100 border border-green-300 rounded-md p-3 mb-2"
            >
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="text-sm text-gray-700">
                    <strong>Date:</strong> {item.date_time}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Staff:</strong>{" "}
                    {item.staff_data?.staff_name || `ID: ${item.staff_data?.id}`}
                  </p>
                </div>
                <FiTrash2
                  className="text-red-500 cursor-no-drop"
                  title="Remove this entry"
                />
              </div>

              <ul className="ml-2 text-sm text-gray-800 space-y-1">
                {fields.map((f) => (
                  <li key={f.name}>
                    <strong>{f.label}:</strong> {item[f.name]}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ExaminationSection;
