import { IoMdArrowRoundBack } from "react-icons/io";
import useIpdVM from "../../../../viewmodels/sub admin/useIpdVM.js";
import useDailyRoundVM from "../../../../viewmodels/sub admin/useDailyRoundVM.js";
import Loader from "../../../Loader.jsx";
import { useState } from "react";
import AddDaliyRound from "./addDailyRound.jsx";

function DailyRound({ onBack }) {
  const { currentPatient, changeStatus } = useIpdVM();
  const { allDailyRoundData, loading } = useDailyRoundVM();
  const [view, setView] = useState("info");

  const dailyRoundDataToDispaly = allDailyRoundData.filter(
    (d) => d.ipd_data === currentPatient.id
  );
  console.log(dailyRoundDataToDispaly, "all daily round data");

  if (loading) return <Loader />;

  if (view === "add") return <AddDaliyRound  onBack={() =>  {setView("info"); changeStatus();}}/>

  return (
    <>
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

        {dailyRoundDataToDispaly.length === 0 ? (
          <div className="max-w-md w-full mx-auto bg-white shadow rounded-xl p-4 space-y-4">
            <p>No data found</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {dailyRoundDataToDispaly.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow rounded-xl p-4 space-y-4"
              >
                {/* Header */}
                <div className="text-sm text-gray-600">
                  <span className="font-semibold">IPD:</span> {item.ipd_data} •{" "}
                  <span className="font-semibold">Staff:</span>{" "}
                  {item?.staff_data?.staff_name}
                </div>
                <div className="text-xs text-gray-500">
                  Date: {new Date(item?.datetime).toLocaleString()}
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-sm border-collapse">
                    <tbody>
                      <tr className="bg-blue-50">
                        <td className="border p-2 w-10">1</td>
                        <td className="border p-2">
                          {item?.staff_data.staff_name}
                        </td>
                        <td className="border p-2">
                          {new Date(item?.datetime).toLocaleString()}
                        </td>
                      </tr>

                      <tr>
                        <td className="border p-2 w-10">2</td>
                        <td className="border p-2" colSpan="2">
                          {item?.daily_chief_complaints?.length > 0
                            ? item?.daily_chief_complaints
                                .map((c) => c.complaints_data?.name)
                                .join(", ")
                            : ""}
                        </td>
                      </tr>

                      <tr>
                        <td className="border p-2 w-10">3</td>
                        <td className="border p-2" colSpan="2">
                          {item?.daily_given_treatment?.length > 0
                            ? item?.daily_given_treatment
                                .flatMap((t) =>
                                  t.given_treatment.map(
                                    (g) => g.medicine_data?.medicine_name
                                  )
                                )
                                .join(", ")
                            : ""}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Notes */}
                {item?.special_notes && (
                  <div className="bg-orange-50 rounded-md p-2 text-sm text-gray-700">
                    <span className="font-semibold">4.</span>{" "}
                    {item?.special_notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        <div>
          <button
            type="submit"
            onClick={() => setView("add")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium shadow mt-6"
          >
            Add IPD daily Round
          </button>
        </div>
      </div>
    </>
  );
}

export default DailyRound;
