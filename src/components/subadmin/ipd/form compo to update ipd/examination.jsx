import React, { useState } from "react";
import InputField from "../../../../components/subadmin/input.jsx";
import { FiTrash2, FiChevronDown, FiChevronUp } from "react-icons/fi"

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
  const [showTaken, setShowTaken] = useState(false);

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
    // <>
    //   <div className="p-2 bg-white shadow rounded flex flex-wrap gap-2 items-center">
    //     {/* Staff Dropdown */}
    //     <div className="w-48">
    //       <select
    //         value={formData.staff_data}
    //         onChange={handleChange}
    //         name="staff_data"
    //         className="input border px-4 py-2 rounded w-full"
    //       >
    //         <option value="">Select Staff</option>
    //         {allStaff?.map((staff) => (
    //           <option key={staff.id} value={staff.id}>
    //             {staff.staff_name}
    //           </option>
    //         ))}
    //       </select>
    //     </div>

    //     {/* Dynamic Fields */}
    //     {fields.map((field) => (
    //       <div className="w-40" key={field.name}>
    //         <InputField
    //           name={field.name}
    //           value={formData[field.name]}
    //           onChange={handleChange}
    //           placeholder={field.placeholder}
    //           label={field.label}
    //         />
    //       </div>
    //     ))}
    //   </div>

    //   {/* List of Entries */}
    //   <div className="mt-4">
    //     <h4 className="font-semibold">{title} Taken:</h4>

    //     {existingData?.length === 0 ? (
    //       <p className="text-sm text-gray-500">No records available.</p>
    //     ) : (
    //       existingData.map((item, i) => (
    //         <div
    //           key={i}
    //           className="bg-green-100 border border-green-300 rounded-md p-3 mb-2"
    //         >
    //           <div className="flex justify-between items-center mb-2">
    //             <div>
    //               <p className="text-sm text-gray-700">
    //                 <strong>Date:</strong> {item.date_time}
    //               </p>
    //               <p className="text-sm text-gray-700">
    //                 <strong>Staff:</strong>{" "}
    //                 {item.staff_data?.staff_name || `ID: ${item.staff_data?.id}`}
    //               </p>
    //             </div>
    //             <FiTrash2
    //               className="text-red-500 cursor-no-drop"
    //               title="Remove this entry"
    //             />
    //           </div>

    //           <ul className="ml-2 text-sm text-gray-800 space-y-1">
    //             {fields.map((f) => (
    //               <li key={f.name}>
    //                 <strong>{f.label}:</strong> {item[f.name]}
    //               </li>
    //             ))}
    //           </ul>
    //         </div>
    //       ))
    //     )}
    //   </div>
    // </>

<>
  {/* Container */}
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mt-6">
    {/* Section Heading */}
    <h3 className="text-2xl font-bold text-blue-700 mb-6 border-b pb-2">{title}</h3>

    {/* Input Row */}
    <div className="flex flex-wrap md:flex-nowrap gap-4 items-end mb-8">
      {/* Staff Select */}
      <div className="w-full md:w-48">
        <label className="text-sm font-medium text-gray-700 mb-1 block">Staff</label>
        <select
          value={formData.staff_data}
          onChange={handleChange}
          required={true}
          name="staff_data"
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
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
        <div className="w-full md:w-40" key={field.name}>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            {field.label}
          </label>
          <InputField
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            placeholder={field.placeholder}
            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
      ))}
    </div>

    {/* Toggleable Taken Section */}
    <div>
      <button
        onClick={() => setShowTaken((prev) => !prev)}
        type="button"
        className="flex items-center justify-between w-full text-left text-lg font-semibold text-gray-800 mb-3"
      >
        <span>{title} Taken</span>
        {showTaken ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
      </button>

      {showTaken && (
        <>
          {existingData?.length === 0 ? (
            <p className="text-sm text-gray-500 ml-1">No records available.</p>
          ) : (
            existingData.map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 hover:shadow transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm text-gray-700 mb-1">
                      <strong>Date:</strong> {item.date_time}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Staff:</strong>{" "}
                      {item.staff_data?.staff_name || `ID: ${item.staff_data?.id}`}
                    </p>
                  </div>
                  <FiTrash2
                    className="text-gray-400 cursor-not-allowed"
                    title="Cannot delete existing entry"
                  />
                </div>

                <ul className="ml-2 text-sm text-gray-800 space-y-2">
                  {fields.map((f) => (
                    <li key={f.name} className="pl-2 border-l-2 border-blue-500">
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
</>
  );
}

export default ExaminationSection;
