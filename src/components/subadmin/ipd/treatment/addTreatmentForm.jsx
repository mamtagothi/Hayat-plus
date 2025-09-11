import { IoMdArrowRoundBack } from "react-icons/io";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function AddTreatmentForm({ onBack }) {
  const { changeStatus } = useIpdVM();

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
        <button
          type="button"
          onClick={() => {
            onBack();
            changeStatus();
          }}
          className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">Add Treatment</h2>
      </div>
    </div>
  );
}

export default AddTreatmentForm;
