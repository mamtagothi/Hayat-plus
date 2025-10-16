import { IoMdArrowRoundBack } from "react-icons/io";

function BackBtn ({onBack, heading}) {
    return (
                <div className="flex items-center gap-4 sticky top-0 bg-gray-100 z-10 py-4">
          {/* Back Button */}
          <button
            type="button"
            onClick={onBack}
            className="px-2 py-1 text-sm text-black border border-blue-300 rounded hover:bg-blue-200 transition"
          >
            <IoMdArrowRoundBack className="text-2xl" />
          </button>

          {/* Title */}
          <h2 className="text-xl md:text-2xl font-bold">{heading}</h2>
        </div>
    );
}

export default BackBtn;