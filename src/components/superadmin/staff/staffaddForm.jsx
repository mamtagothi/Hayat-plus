import { useState, useEffect } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBuilding,
  FaCalendarAlt,
  FaClock,
  FaMoneyBillWave,
} from "react-icons/fa";
import BackBtn from "../../BackBtn.jsx";
import Loader from "../../Loader.jsx";

function StaffForm({ onBack, initialData = null, onSubmit }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    staff_name: "",
    dob: "",
    department: "",
    mobile_no: "",
    email: "",
    address: "",
    base_monthly_salary: "",
    work_timings: "",
    date_of_joining: new Date().toISOString().split("T")[0],
  });

  // Populate form in edit mode
  useEffect(() => {
    if (initialData) {
      setFormData({
        staff_name: initialData.staff_name || "",
        dob: initialData.dob || "",
        department: initialData.department || "",
        mobile_no: initialData.mobile_no || "",
        email: initialData.email || "",
        address: initialData.address || "",
        base_monthly_salary: initialData.base_monthly_salary || "",
        work_timings: initialData.work_timings || "",
        date_of_joining:
          initialData.date_of_joining ||
          new Date().toISOString().split("T")[0],
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(formData);
  };

  if (loading) return <Loader />;

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
      <BackBtn
        onBack={onBack}
        heading={initialData ? "Edit Staff" : "Add Staff"}
      />

      <div className="max-w-full mx-auto bg-white shadow-md rounded-xl p-6 mt-6 border border-gray-200">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Staff Name */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaUser className="text-gray-500 mr-3" />
            <input
              type="text"
              name="staff_name"
              placeholder="Enter Staff Name"
              value={formData.staff_name}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Date of Birth */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaCalendarAlt className="text-gray-500 mr-3" />
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Department */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaBuilding className="text-gray-500 mr-3" />
            <input
              type="text"
              name="department"
              placeholder="Enter Department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Mobile No */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaPhone className="text-gray-500 mr-3" />
            <input
              type="tel"
              name="mobile_no"
              placeholder="Enter Mobile No"
              value={formData.mobile_no}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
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

          {/* Base Monthly Salary */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaMoneyBillWave className="text-gray-500 mr-3" />
            <input
              type="number"
              name="base_monthly_salary"
              placeholder="Enter Base Monthly Salary"
              value={formData.base_monthly_salary}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Work Timings */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaClock className="text-gray-500 mr-3" />
            <input
              type="text"
              name="work_timings"
              placeholder="Enter Work Timings (e.g. 9 AM - 5 PM)"
              value={formData.work_timings}
              onChange={handleChange}
              required
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Date of Joining */}
          <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 focus-within:border-blue-500">
            <FaCalendarAlt className="text-gray-500 mr-3" />
            <input
              type="date"
              name="date_of_joining"
              value={formData.date_of_joining}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full cursor-pointer py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md"
          >
            {initialData ? "Update Staff" : "Add Staff"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default StaffForm;
