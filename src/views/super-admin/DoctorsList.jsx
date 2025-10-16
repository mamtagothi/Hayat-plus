import useDoctorVM from "../../viewmodels/sub admin/useDoctorVM";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import Loader from "../../components/Loader";
import { useState } from "react";
import DoctorForm from "../../components/superadmin/doctor/doctoraddform.jsx";
import {
  createDoctor,
  updateDoctor,
  deleteDoctor,
} from "../../models/doctorsSlice.js";
import { useDispatch } from "react-redux";

export default function DoctorsList() {
  const { allDoctor, isLoading, changeStatus } = useDoctorVM();
  const [view, setView] = useState("list");
  const onBack = () => {
    setView("list");
  };
  const dispatch = useDispatch();
  const [editableData, setEditableData] = useState(null);

  if (view === "add" || view === "edit")
    return (
      <DoctorForm
        onBack={onBack}
        onSubmit={async (fd) => {
          const payload = {
            doctor_name: fd.name,
            specialization_id: fd.specialization_id,
            address: fd.address,
            mobile_no: fd.phone,
            email: fd.email,
            date_of_joining: fd.date,
          };
          if (view === "add") {
            const data = await dispatch(createDoctor(payload));
            if (data.payload.status === "success") {
              changeStatus();
              onBack();
            } else {
              alert("something went wrong");
            }
          } else {
            const payload = {
              doctor_name: fd.name,
              specialization_id: fd.specialization_id,
              address: fd.address,
              mobile_no: fd.phone,
              email: fd.email,
              date_of_joining: fd.date,
            };
            const data = await dispatch(
              updateDoctor({ data: payload, id: editableData.id })
            );

            if (data.payload.status === "success") {
              changeStatus();
              onBack();
              setEditableData(null);
            } else {
              alert("something went wrong");
            }
          }
        }}
        initialData={editableData}
      />
    );

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex h-screen">
        {/* Sidebar would go here in a real implementation */}

        <div className="flex-1 overflow-auto">
          {/* Main Content */}
          <main className="p-6">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">
                Doctors Directory
              </h2>
              <button
                onClick={() => setView("add")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg flex items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Add New Doctor
              </button>
            </div>

            {/* Doctors Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Doctors List</h3>
                {allDoctor.length === 0 ? (
                  <p className="text-gray-500">
                    No doctors found. Add a new doctor to get started.
                  </p>
                ) : (
                  <div className="rounded-lg border border-gray-200 shadow-sm">
                    <div className="max-h-[calc(100vh-220px)] overflow-y-auto">
                      <table className="min-w-full divide-y divide-gray-200 text-sm">
                        {/* Table Head */}
                        <thead className="sticky top-0 bg-white z-10 shadow-sm">
                          <tr className="text-left text-gray-700 font-semibold">
                            <th className="px-4 py-3">Sr. No</th>
                            <th className="px-4 py-3">Doctor Name</th>
                            <th className="px-4 py-3">Specialization</th>
                            <th className="px-4 py-3">Address</th>
                            <th className="px-4 py-3">Mobile No</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">Date of Joining</th>
                            <th className="px-4 py-3">Doctor ID</th>
                            <th className="px-4 py-3 text-center">Actions</th>
                          </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody className="bg-white divide-y divide-gray-200">
                          {allDoctor.map((doctor, index) => (
                            <tr
                              key={doctor.id || index}
                              className="hover:bg-gray-50"
                            >
                              <td className="px-4 py-3">{index + 1}</td>
                              <td className="px-4 py-3">
                                {doctor.doctor_name || "N/A"}
                              </td>
                              <td className="px-4 py-3">
                                {doctor.specialization_id
                                  ?.specialization_name || "N/A"}
                              </td>
                              <td className="px-4 py-3">
                                {doctor.address || "N/A"}
                              </td>
                              <td className="px-4 py-3">
                                {doctor.mobile_no || "N/A"}
                              </td>
                              <td className="px-4 py-3">
                                {doctor.email || "N/A"}
                              </td>
                              <td className="px-4 py-3">
                                {doctor.date_of_joining || "N/A"}
                              </td>
                              <td className="px-4 py-3">
                                {doctor.id || "N/A"}
                              </td>

                              {/* Actions */}
                              <td className="px-4 py-3 flex gap-2 justify-center flex-nowrap">
                                <button
                                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-[12px] flex items-center gap-1"
                                  onClick={() => {
                                    setEditableData(doctor);
                                    setView("edit");
                                  }}
                                >
                                  <FiEdit className="text-sm" />
                                  Edit
                                </button>
                                <button
                                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-[12px] flex items-center gap-1"
                                  onClick={async () => {
                                    const comform = window.confirm(
                                      "Are you sure you want to delete this data"
                                    );

                                    if (comform) {
                                      await dispatch(deleteDoctor(doctor.id));
                                      changeStatus();
                                    }
                                  }}
                                >
                                  <FiTrash2 className="text-sm" />
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
