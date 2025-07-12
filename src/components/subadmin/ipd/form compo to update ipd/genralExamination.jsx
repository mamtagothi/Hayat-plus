// import React, { useState } from "react";
// import InputField from "../../../../components/subadmin/input.jsx";
// import { FiTrash2 } from "react-icons/fi";
// import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
// import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

// function GenralExamination() {
//   const { allStaff } = useStaffVM();
//   const { updateGeneralExamination, existingGenralExamination } = useIpdVM();

//   const [formData, setFormData] = useState({
//     temperature: "",
//     pulse: "",
//     RR: "",
//     BP: "",
//     SPO2: "",
//     sugar: "",
//     staff_data: "",
//   });

//   const formatIndianDate = () => {
//     const now = new Date();
//     const day = now.getDate().toString().padStart(2, "0");
//     const month = (now.getMonth() + 1).toString().padStart(2, "0");
//     const year = now.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

// const handleChange = (e) => {
//   const { name, value } = e.target;

//   // Update local state first
//   setFormData((prev) => {
//     const updated = { ...prev, [name]: value };

//     // If staff is selected (after or before), dispatch entry
//     if (updated.staff_data) {
//       const entry = {
//         ...updated,
//         staff_data: parseInt(updated.staff_data),
//         date_time: formatIndianDate(),
//       };
//       updateGeneralExamination(entry);
//     }

//     return updated;
//   });
// };




//   return (
//     <>
//       <div className="p-2 bg-white shadow rounded flex flex-wrap gap-2 items-center">
//         {/* Staff Dropdown */}
//         <div className="w-48">
//           <select
//             value={formData.staff_data}
//             onChange={handleChange}
//             name="staff_data"
//             className="input border px-4 py-2 rounded w-full"
//           >
//             <option value="">Select Staff</option>
//             {allStaff?.map((staff) => (
//               <option key={staff.id} value={staff.id}>
//                 {staff.staff_name}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Input Fields */}
//         {[
//           { name: "BP", label: "Blood Pressure", placeholder: "BP" },
//           { name: "pulse", label: "PR", placeholder: "PR" },
//           { name: "SPO2", label: "SPO2", placeholder: "SPO2" },
//           { name: "sugar", label: "Sugar", placeholder: "Sugar" },
//           { name: "temperature", label: "Temperature", placeholder: "Temperature" },
//           { name: "RR", label: "RR", placeholder: "RR" },
//         ].map((field) => (
//           <div className="w-40" key={field.name}>
//             <InputField
//               name={field.name}
//               value={formData[field.name]}
//               onChange={handleChange}
//               placeholder={field.placeholder}
//               label={field.label} 
//             />
//           </div>
//         ))}
//       </div>

//       {/* List */}
//       <div className="mt-4">
//         <h4 className="font-semibold">General Examination Taken:</h4>

//         {existingGenralExamination?.length === 0 ? (
//           <p className="text-sm text-gray-500">No records available.</p>
//         ) : (
//           existingGenralExamination.map((item, i) => (
//             <div
//               key={i}
//               className="bg-green-100 border border-green-300 rounded-md p-3 mb-2"
//             >
//               <div className="flex justify-between items-center mb-2">
//                 <div>
//                   <p className="text-sm text-gray-700">
//                     <strong>Date:</strong> {item.date_time}
//                   </p>
//                   <p className="text-sm text-gray-700">
//                     <strong>Staff:</strong>{" "}
//                     {item.staff_data?.staff_name ||
//                       `ID: ${item.staff_data?.id}`}
//                   </p>
//                 </div>
//                 <FiTrash2
//                   className="text-red-500 cursor-no-drop"
//                   title="Remove this entry"
//                 />
//               </div>

//               <ul className="ml-2 text-sm text-gray-800 space-y-1">
//                 <li><strong>BP:</strong> {item.BP}</li>
//                 <li><strong>Pulse:</strong> {item.pulse}</li>
//                 <li><strong>RR:</strong> {item.RR}</li>
//                 <li><strong>SPO2:</strong> {item.SPO2}</li>
//                 <li><strong>Sugar:</strong> {item.sugar}</li>
//                 <li><strong>Temperature:</strong> {item.temperature}</li>
//               </ul>
//             </div>
//           ))
//         )}
//       </div>
//     </>
//   );
// }

// export default GenralExamination;




import ExaminationSection from "./examination.jsx";
import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function GeneralExamination() {
  const { allStaff } = useStaffVM();
  const { updateGeneralExamination, existingGenralExamination } = useIpdVM();

  const generalFields = [
    { name: "BP", label: "Blood Pressure", placeholder: "BP" },
    { name: "pulse", label: "PR", placeholder: "PR" },
    { name: "SPO2", label: "SPO2", placeholder: "SPO2" },
    { name: "sugar", label: "Sugar", placeholder: "Sugar" },
    { name: "temperature", label: "Temperature", placeholder: "Temperature" },
    { name: "RR", label: "RR", placeholder: "RR" },
  ];

  return (
    <ExaminationSection
      title="General Examination"
      allStaff={allStaff}
      fields={generalFields}
      updateFunction={updateGeneralExamination}
      existingData={existingGenralExamination}
    />
  );
}

export default GeneralExamination;
