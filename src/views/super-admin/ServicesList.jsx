import { FiEdit, FiTrash2, FiSearch, FiPlus } from "react-icons/fi";
import { useState } from "react";
import { useDispatch } from "react-redux";
import useServiceVM from "../../viewmodels/sub admin/useServiceVM.js";
import {
  createService,
  updateService,
  deleteService,
} from "../../models/sub admin/serviceSlice.js";
import Loader from "../../components/Loader.jsx";
import ServiceForm from "../../components/superadmin/service/serviceForm.jsx"; // Your separate form
import toast from "react-hot-toast"; // Optional: for notifications

export default function ServicesList() {
  const dispatch = useDispatch();
  const { allServices, isLoading } = useServiceVM();

  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const [formData, setFormData] = useState({
    service_name: "",
    service_price: "",
  });

  // Filtered services based on search
  const filteredServices = allServices.filter((service) =>
    service.service_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openAddForm = () => {
    setIsEditing(false);
    setEditingService(null);
    setFormData({ service_name: "", service_price: "" });
    setShowForm(true);
  };

  const openEditForm = (service) => {
    setIsEditing(true);
    setEditingService(service);
    setFormData({
      service_name: service.service_name,
      service_price: service.service_price.toString(),
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      service_name: formData.service_name.trim(),
      service_price: parseFloat(formData.service_price),
    };

    try {
      if (isEditing && editingService) {
        // Update existing service
        await dispatch(
          updateService({ id: editingService.id, data: payload })
        ).unwrap();

        toast.success("Service updated successfully!");
      } else {
        // Create new service
        await dispatch(createService(payload)).unwrap();
        toast.success("Service added successfully!");
      }

      setShowForm(false);
    } catch (error) {
      console.error("Service operation failed:", error);
      toast.error(
        error?.message || `Failed to ${isEditing ? "update" : "add"} service`
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?"))
      return;

    try {
      await dispatch(deleteService(id)).unwrap();
      toast.success("Service deleted successfully");
    } catch (error) {
      toast.error("Failed to delete service");
    }
  };

  const clearForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditingService(null);
    setFormData({ service_name: "", service_price: "" });
  };

  if (isLoading && allServices.length === 0) {
    return <Loader />;
  }

  return (
    <>
      {/* Service Form Modal */}
      {showForm && (
        <ServiceForm
          isEditing={isEditing}
          handleSubmit={handleSubmit}
          formData={formData}
          handleInputChange={handleInputChange}
          clearForm={clearForm}
        />
      )}

      {/* Main Layout */}
      <div className="min-h-screen bg-gray-50">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Services Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Manage hospital services and their pricing
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search */}
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full sm:w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                </div>

                {/* Add Button */}
                <button
                  onClick={openAddForm}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-5 rounded-lg shadow flex items-center justify-center gap-2 transition"
                >
                  <FiPlus className="text-lg" />
                  Add Service
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {filteredServices.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-gray-500 text-lg">
                  {searchTerm
                    ? "No services found matching your search."
                    : "No services available. Click 'Add Service' to create one."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Sr. No
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Service Name
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Price
                      </th>
                      <th className="px-6 py-4 text-right font-medium text-gray-700 pr-8">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredServices.map((service, index) => (
                      <tr
                        key={service.id}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="px-6 py-4 text-gray-600">{index + 1}</td>
                        <td className="px-6 py-4 font-medium text-gray-900 capitalize">
                          {service.service_name}
                        </td>
                        <td className="px-6 py-4 text-gray-800 font-medium">
                          ₹
                          {Number(service.service_price).toLocaleString(
                            "en-IN"
                          )}
                        </td>
                        <td className="px-6 py-4 text-right pr-8">
                          <div className="flex justify-end items-center gap-2">
                            <button
                              onClick={() => openEditForm(service)}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition shadow-sm"
                              title="Edit"
                            >
                              <FiEdit className="text-sm" />
                            </button>
                            <button
                              onClick={() => handleDelete(service.id)}
                              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition shadow-sm"
                              title="Delete"
                            >
                              <FiTrash2 className="text-sm" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-6 text-right">
            <p className="text-sm text-gray-600">
              Total Services:{" "}
              <span className="font-semibold text-gray-900">
                {allServices.length}
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
