import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";

function AddDaliyRound({ onBack }) {

    const { currentPatient } = useIpdVM();

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
        <button
          type="button"
          onClick={onBack}
          className="p-2 text-black border border-blue-300 rounded hover:bg-blue-200 transition"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">
          IPD Daily Rounds (IPD: {currentPatient.id})
        </h2>
      </div>
    </div>
  );
}

export default AddDaliyRound;
