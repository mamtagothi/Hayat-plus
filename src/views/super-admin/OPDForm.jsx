import React, { useState } from 'react';

const OPDForm = () => {
      const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Sarah Lee", specialty: "Cardiology", email: "sarah.lee@example.com", phone: "+1 (555) 123-4567", doj: "2023-01-10" },
    { id: 2, name: "Dr. Raj Patel", specialty: "Neurology", email: "raj.patel@example.com", phone: "+1 (555) 234-5678", doj: "2023-03-15" },
    { id: 3, name: "Dr. Anna Kim", specialty: "Pediatrics", email: "anna.kim@example.com", phone: "+1 (555) 345-6789", doj: "2023-05-21" },
    { id: 4, name: "Dr. David Miller", specialty: "Orthopedics", email: "david.miller@example.com", phone: "+1 (555) 456-7890", doj: "2023-07-04" }
  ]);
  const [patientData, setPatientData] = useState({
    name: '',
    age: '',
    address: '',
    mobile: '',
    service: '',
    amount: '',
  });

  const [errors, setErrors] = useState({});
  const [services, setServices] = useState([]);

  const validate = () => {
    const newErrors = {};
    if (!patientData.name) newErrors.name = 'Name is required';
    if (!patientData.age || patientData.age <= 0) newErrors.age = 'Valid age required';
    if (!patientData.mobile || patientData.mobile.length < 10) newErrors.mobile = 'Valid mobile number required';
    return newErrors;
  };

  const handleChange = (e) => {
    setPatientData({ ...patientData, [e.target.name]: e.target.value });
  };

  const handleAddService = () => {
    if (!patientData.service || !patientData.amount) return;
    setServices([...services, { service: patientData.service, amount: parseFloat(patientData.amount) }]);
    setPatientData({ ...patientData, service: '', amount: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validate();
    setErrors(formErrors);
    if (Object.keys(formErrors).length === 0) {
      console.log("Submit patient data:", { ...patientData, services });
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">OPD Form</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-4">
          <label className="block font-medium">Patient Name</label>
          <input
            type="text"
            name="name"
            value={patientData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
        </div>

        <div className="mb-4">
          <label className="block font-medium">Age</label>
          <input
            type="number"
            name="age"
            value={patientData.age}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.age && <p className="text-red-600 text-sm">{errors.age}</p>}
        </div>

        <div className="mb-4">
          <label className="block font-medium">Address</label>
          <input
            type="text"
            name="address"
            value={patientData.address}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block font-medium">Mobile</label>
          <input
            type="text"
            name="mobile"
            value={patientData.mobile}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.mobile && <p className="text-red-600 text-sm">{errors.mobile}</p>}
        </div>

        {/* Service Add Section */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Service"
            name="service"
            value={patientData.service}
            onChange={handleChange}
            className="flex-1 border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Amount"
            name="amount"
            value={patientData.amount}
            onChange={handleChange}
            className="w-24 border p-2 rounded"
          />
          <button
            type="button"
            onClick={handleAddService}
            className="bg-blue-500 text-white px-3 py-2 rounded"
          >
            +
          </button>
        </div>

        {/* Display Added Services */}
        {services.length > 0 && (
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Services Added:</h3>
            <ul className="list-disc ml-5">
              {services.map((s, i) => (
                <li key={i}>{s.service} — ₹{s.amount}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Cash / Submit */}
        <div className="mt-6">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default OPDForm;
