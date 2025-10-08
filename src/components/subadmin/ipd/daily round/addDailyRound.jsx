import { IoMdArrowRoundBack } from "react-icons/io";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM";
import Staff from "../update/staffOptions.jsx";
import { useState } from "react";
import ChiefComplaintsInput from "../form compo to update ipd/dailyChiefComplaint.jsx";
import GeneralExamination from "../form compo to update ipd/genralExamination.jsx";
import DailyTreatment from "../form compo to update ipd/dailyTreatment.jsx";
import InputField from "../../input.jsx";
import { useDispatch } from "react-redux";
import useDailyRoundVM from "../../../../viewmodels/sub admin/useDailyRoundVM.js";

function AddDaliyRound({ onBack }) {
  const { currentPatient } = useIpdVM();
  const [specialNotes, setSpecialNotes] = useState("");
  const [commonStaff, setCommonStaff] = useState("");
  const dispatch = useDispatch();
  const { postReq, patchReqFormData } = useDailyRoundVM();

const handleForm = async () => {
  const res = await postReq(); // it will automatically pull from Redux
  console.log(res);
  onBack();
};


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
      <div className="flex flex-col gap-6">
        <Staff commonStaff={commonStaff} setCommonStaff={setCommonStaff} />
        <ChiefComplaintsInput mode={"daily_round"} commonStaff={commonStaff} patchReqFormData={patchReqFormData} />
        <GeneralExamination mode={"daily_round"} commonStaff={commonStaff} />
        <DailyTreatment commonStaff={commonStaff} mode={"daily_round"} />
        <InputField
          placeholder="Enter Special notes"
          value={specialNotes}
          onChange={(e) => {
            setSpecialNotes(e.target.value);
            dispatch({
              type: "DailyRound/addSpecialNotes",
              payload: e.target.value,
            });
          }}
        />

        <button
          onClick={handleForm}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium shadow"
        >
          Save Daily Round
        </button>
      </div>
    </div>
  );
}

export default AddDaliyRound;
