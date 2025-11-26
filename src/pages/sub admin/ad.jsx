import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useState } from "react";
import useAdVM from "../../viewmodels/sub admin/useAdVM";
import { deleteAd } from "../../models/sub admin/adSlice"; // you'll create this
import Loader from "../../components/Loader.jsx";
import AdForm from "../../components/superadmin/ad/adForm.jsx"; // we'll make later

const Ad = () => {
  const dispatch = useDispatch();
  const { allAd, isLoading } = useAdVM();

  const [showForm, setShowForm] = useState(false);
  const [selectedAd, setSelectedAd] = useState(null);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this advertisement?")) {
      dispatch(deleteAd(id)).then(() => {
        alert("Advertisement deleted successfully!");
      });
    }
  };

  const openEditForm = (ad) => {
    setSelectedAd(ad);
    setShowForm(true);
  };

  const openAddForm = () => {
    setSelectedAd(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setSelectedAd(null);
  };

  // Base URL for images (adjust according to your backend)
  const IMAGE_BASE_URL = "https://adminapi.hayatplus.online"; // Change this!

  if (isLoading) return <Loader />;

  // Show Form (Add/Edit)
  if (showForm) {
    return <AdForm ad={selectedAd} onBack={closeForm} />;
  }

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
          <h1 className="text-2xl font-bold text-gray-800">
            Advertisement Management
          </h1>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm shadow-sm transition"
          >
            <FiPlus size={16} />
            Add Ad
          </button>
        </div>

        {/* Table */}
        {allAd?.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-10 text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-lg w-20 h-20 mx-auto mb-4" />
            <p className="text-gray-500 text-sm">No advertisements added yet</p>
            <button
              onClick={openAddForm}
              className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              + Add your first advertisement
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase">
                      Sr. No
                    </th>
                    <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase">
                      Image
                    </th>
                    <th className="px-4 py-3 text-center text-[11px] font-semibold text-gray-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                  {allAd?.map((ad, index) => (
                    <tr key={ad.id} className="hover:bg-gray-50">
                      {/* Sr No */}
                      <td className="px-4 py-3 text-gray-700">{index + 1}</td>

                      {/* Image */}
                      <td className="px-4 py-3">
                        <img
                          src={`${IMAGE_BASE_URL}${ad.file}`}
                          alt="Ad"
                          className="w-24 h-16 object-cover rounded-md border"
                          onError={(e) =>
                            (e.target.src = "/placeholder-image.jpg")
                          }
                        />
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEditForm(ad)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-md transition"
                            title="Edit"
                          >
                            <FiEdit size={14} />
                          </button>

                          <button
                            onClick={() => handleDelete(ad.id)}
                            className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-md transition"
                            title="Delete"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Total Count */}
        <div className="mt-4 text-right">
          <p className="text-xs text-gray-600">
            Total Advertisements:{" "}
            <span className="font-semibold text-blue-600">
              {allAd?.length || 0}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Ad;
