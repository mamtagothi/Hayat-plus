import { useState, useEffect } from "react";
import {
  FaUserMd,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUser,
} from "react-icons/fa";
import { MdOutlineMedicalServices } from "react-icons/md";
import BackBtn from "../../BackBtn.jsx";
import Loader from "../../Loader.jsx";
import useDoctorSpecializationVM from "../../../viewmodels/super admin/usedoctorSpecializationVM.js";

function DoctorForm({ onBack, initialData = null, onSubmit }) {
  const { loading, allSpecialization } = useDoctorSpecializationVM();

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    specialization_id: "",
    email: "",
    phone: "",
    address: "",
    date: new Date().toISOString().split("T")[0], // default today’s date
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.doctor_name || "",
        specialization: initialData.specialization_id.specialization_name || "",
        specialization_id: initialData.specialization_id.id || "",
        email: initialData.email || "",
        phone: initialData.mobile_no || "",
        address: initialData.address || "",
        date: initialData.date_of_joining || new Date().toISOString().split("T")[0],
      });
    }
  }, [initialData]);

  if (loading) return <Loader />;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "specialization") {
      const selected = allSpecialization.find(
        (spec) => spec.specialization_name === value
      );
      setFormData((prev) => ({
        ...prev,
        specialization: value,
        specialization_id: selected ? selected.id : "",
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(formData);
  };

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
      <BackBtn
        onBack={onBack}
        heading={initialData ? "Edit Doctor" : "Add Doctor"}
      />

      <div className="max-w-full mx-auto bg-white shadow-md rounded-xl p-6 mt-6 border border-gray-200">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaUser className="text-gray-500 mr-3" />
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Specialization */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <MdOutlineMedicalServices className="text-gray-500 mr-3" />
            <input
              list="specialization-list"
              name="specialization"
              placeholder="Enter or select Specialty"
              value={formData.specialization}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
            <datalist id="specialization-list">
              {allSpecialization.map((spec) => (
                <option key={spec.id} value={spec.specialization_name} />
              ))}
            </datalist>
          </div>

          {/* Email */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaEnvelope className="text-gray-500 mr-3" />
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Phone */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaPhone className="text-gray-500 mr-3" />
            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Address */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaMapMarkerAlt className="text-gray-500 mr-3" />
            <input
              type="text"
              name="address"
              placeholder="Enter Address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Date */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full cursor-pointer py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md"
          >
            {initialData ? "Update Doctor" : "Add Doctor"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default DoctorForm;
