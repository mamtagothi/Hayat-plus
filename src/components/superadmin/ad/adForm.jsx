// import { useDispatch } from "react-redux";
// import { createAd, updateAd } from "../../../models/sub admin/adSlice.js";

// function AdForm () {

//     const dispatch = useDispatch();

//     return (
//         <h1>
//             this is the add adform section
//         </h1>
//     );
// }

// export default AdForm;


import { FiArrowLeft, FiUpload, FiX } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useState, useRef } from "react";
import {
  createAd,
  updateAd,
} from "../../../models/sub admin/adSlice.js";
import Loader from "../../Loader.jsx";

const AdForm = ({ ad, onBack }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(ad?.file ? `${import.meta.env.VITE_API_BASE_URL || "https://adminapi.hayatplus.online"}${ad.file}` : null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = !!ad;

  // Handle file selection
  const handleFileChange = (file) => {
    if (file && file.type.startsWith("image/")) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag & Drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  };

  const handleClickUpload = () => {
    fileInputRef.current.click();
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile && !isEditMode) {
      alert("Please upload an image");
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();
    if (imageFile) {
      formData.append("file", imageFile);
    }

    try {
      if (isEditMode) {
        await dispatch(updateAd({ id: ad.id, data: formData })).unwrap();
        alert("Advertisement updated successfully!");
      } else {
        await dispatch(createAd(formData)).unwrap();
        alert("Advertisement added successfully!");
      }
      onBack();
    } catch (err) {
      console.error(err);
      alert("Error: " + (err.message || "Failed to save advertisement"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onBack}
            className="text-gray-600 hover:text-gray-900 transition p-2 hover:bg-gray-100 rounded-lg"
          >
            <FiArrowLeft size={28} />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            {isEditMode ? "Edit Advertisement" : "Add New Advertisement"}
          </h1>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Upload Area */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-4">
                Advertisement Image
              </label>

              {!imagePreview ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={handleClickUpload}
                  className={`border-3 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all
                    ${isDragging 
                      ? "border-blue-500 bg-blue-50" 
                      : "border-gray-300 hover:border-gray-400 bg-gray-50"
                    }`}
                >
                  <FiUpload size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-700">
                    Drop your image here, or <span className="text-blue-600 underline">click to browse</span>
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Supports: JPG, PNG, GIF (Max 10MB)
                  </p>
                </div>
              ) : (
                <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-gray-200">
                  <img
                    src={imagePreview}
                    alt="Advertisement preview"
                    className="w-full h-96 object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-lg transition"
                  >
                    <FiX size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={handleClickUpload}
                    className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium shadow-lg transition flex items-center gap-2"
                  >
                    <FiUpload size={18} />
                    Change Image
                  </button>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e.target.files[0])}
                className="hidden"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-4 rounded-xl transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting || (!imageFile && !isEditMode)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 rounded-xl transition flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <Loader size="sm" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>{isEditMode ? "Update Advertisement" : "Add Advertisement"}</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdForm;