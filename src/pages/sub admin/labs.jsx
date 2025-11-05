import { useEffect, useState } from "react";
import {
  AiOutlineSearch,
  AiOutlineDelete,
  AiOutlineEdit,
  AiOutlineEye,
} from "react-icons/ai";
import { FaMoneyBillWave } from "react-icons/fa";
import { format, addDays, subDays, isSameDay } from "date-fns";

import Loader from "../../components/Loader";
import useLabViewModel from "../../viewmodels/sub admin/useLabsVM.js"; // <-- create this
import LabForm from "../../components/subadmin/lab/labform.jsx";
// import ViewLabDetails from "../../components/subadmin/lab/ViewLabDetails";
// import UpdateLabForm from "../../components/subadmin/lab/UpdateLabForm";
// import DeleteLabConfirm from "../../components/subadmin/lab/DeleteLabConfirm";

const Lab = () => {
  /* ------------------------------------------------------------------ */
  /* 1. DATA & STATE                                                    */
  /* ------------------------------------------------------------------ */
  const {
    allLabsData: labs,
    isLoading,
    isError,
    error,
    todaysTotalCollection, // (labsArray) => number
  } = useLabViewModel();

  const [activeView, setActiveView] = useState("list");
  const [selectedLab, setSelectedLab] = useState(null);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [dateFiltered, setDateFiltered] = useState([]);
  const [filteredLabs, setFilteredLabs] = useState([]);

  /* ------------------------------------------------------------------ */
  /* 2. DATE FILTERING                                                  */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    if (!labs?.length) return;

    const filtered = labs.filter((l) =>
      isSameDay(new Date(l.date_time.split(" ")[0]), currentDate)
    );
    setDateFiltered(filtered);
    setFilteredLabs(filtered);
  }, [labs, currentDate]);

  const goPrev = () => setCurrentDate((d) => subDays(d, 1));
  const goNext = () => setCurrentDate((d) => addDays(d, 1));

  /* ------------------------------------------------------------------ */
  /* 3. SEARCH                                                          */
  /* ------------------------------------------------------------------ */
  const handleSearch = (q) => {
    const lower = q.toLowerCase();
    if (!q) {
      setFilteredLabs(dateFiltered);
      return;
    }
    const result = dateFiltered.filter(
      (l) =>
        l.name?.toLowerCase().includes(lower) ||
        l.sr_no?.toLowerCase().includes(lower) ||
        l.address?.toLowerCase().includes(lower) ||
        l.mobile_no?.toString().includes(lower)
    );
    setFilteredLabs(result);
  };

  /* ------------------------------------------------------------------ */
  /* 4. VIEW SWITCHER                                                   */
  /* ------------------------------------------------------------------ */
  const switchView = (view, lab) => {
    setSelectedLab(lab);
    setActiveView(view);
  };

  /* ------------------------------------------------------------------ */
  /* 5. RENDER GUARDS                                                   */
  /* ------------------------------------------------------------------ */
  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="p-4 text-red-600">Error loading Lab data: {error}</div>
    );

  /* ---------- MODAL VIEWS ---------- */
  if (activeView === "view")
    return (
      <ViewLabDetails lab={selectedLab} onBack={() => setActiveView("list")} />
    );
  if (activeView === "update")
    return (
      <UpdateLabForm lab={selectedLab} onBack={() => setActiveView("list")} />
    );
  if (activeView === "delete")
    return (
      <DeleteLabConfirm
        lab={selectedLab}
        onBack={() => setActiveView("list")}
      />
    );

    if(activeView ===  "add")  {
      return  <LabForm onBack={() => setActiveView("list")}/>
    }

  /* ------------------------------------------------------------------ */
  /* 6. MAIN LIST VIEW                                                  */
  /* ------------------------------------------------------------------ */
  return (
    <div className="p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* --------------------- HEADER --------------------- */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          {/* Total Collection */}
          <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-lg border border-green-300 shadow-sm">
            <FaMoneyBillWave className="text-green-700 text-2xl" />
            <span className="text-green-800 font-semibold">
              ₹ {todaysTotalCollection(filteredLabs).toFixed(2)}
            </span>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-80">
            <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-700 text-lg" />
            <input
              type="text"
              placeholder="Search by Name, SR No, Address, Mobile"
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border placeholder:text-blue-700 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 text-sm"
            />
          </div>

          {/* Date + Total */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex items-center gap-3">
              <button
                onClick={goPrev}
                className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
              >
                Previous
              </button>

              <input
                type="date"
                value={format(currentDate, "yyyy-MM-dd")}
                onChange={(e) => setCurrentDate(new Date(e.target.value))}
                className="px-3 py-1.5 border border-gray-300 rounded-md shadow-sm text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <button
                onClick={goNext}
                className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium px-3 py-1.5 rounded-md transition"
              >
                Next
              </button>
            </div>

            <div className="text-gray-700 text-sm sm:text-base font-medium">
              Total:{" "}
              <span className="text-blue-600 font-semibold">
                {labs?.length ?? 0}
              </span>
            </div>
          </div>

          {/* Add Button – (optional) */}
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow transition-colors"
            onClick={() => switchView("add")}
          >
            + Add Lab
          </button>
        </div>

        {/* --------------------- TABLE / CARDS --------------------- */}
        {filteredLabs.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <p className="text-gray-500 text-lg">No lab records found</p>
          </div>
        ) : (
          <div className="h-[calc(100vh-220px)] overflow-y-auto rounded-lg border border-gray-200 shadow-sm">
            {/* ==== DESKTOP TABLE ==== */}
            <table className="hidden sm:table min-w-full divide-y divide-gray-200 text-sm">
              <thead className="sticky top-0 bg-white z-10 shadow-sm">
                <tr className="text-left text-gray-700 font-semibold">
                  <th className="px-4 py-3">Sr. No</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">SR No</th>
                  <th className="px-4 py-3">Age</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLabs.map((lab, idx) => (
                  <tr key={lab.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{idx + 1}</td>
                    <td
                      className="px-4 py-3 max-w-[150px] truncate"
                      title={lab.name}
                    >
                      {lab.name || "N/A"}
                    </td>
                    <td className="px-4 py-3">{lab.address || "N/A"}</td>
                    <td className="px-4 py-3">
                      {lab.date_time?.split(" ")[0] || "N/A"}
                    </td>
                    <td className="px-4 py-3">{lab.sr_no || "N/A"}</td>
                    <td className="px-4 py-3">{lab.age || "N/A"}</td>
                    <td className="px-4 py-3">{lab.gender || "N/A"}</td>
                    <td className="px-4 py-3">{lab.total_amount || "N/A"}</td>

                    {/* ---------- ACTION BUTTONS ---------- */}
                    <td className="px-4 py-3 flex gap-2 justify-center">
                      <button
                        title="View"
                        className="bg-teal-600 hover:bg-teal-700 text-white p-1.5 rounded-md"
                        onClick={() => switchView("view", lab)}
                      >
                        <span className="flex gap-1">
                          <AiOutlineEye className="text-lg" /> View
                        </span>
                      </button>

                      <button
                        title="Update"
                        className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded-md"
                        onClick={() => switchView("update", lab)}
                      >
                        <span className="flex gap-1">
                          <AiOutlineEdit className="text-lg" /> Update
                        </span>
                      </button>

                      <button
                        title="Delete"
                        className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-md"
                        onClick={() => switchView("delete", lab)}
                      >
                        <span className="flex gap-1">
                          <AiOutlineDelete className="text-lg" /> Delete{" "}
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* ==== MOBILE CARDS ==== */}
            <div className="sm:hidden space-y-4 p-4">
              {filteredLabs.map((lab, idx) => (
                <div
                  key={lab.id}
                  className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 space-y-2"
                >
                  <div className="flex justify-between text-sm text-gray-600">
                    <span className="font-semibold">Sr: {idx + 1}</span>
                    <span>{lab.date_time?.split(" ")[0] || "N/A"}</span>
                  </div>

                  <p className="font-bold text-gray-800">{lab.name || "N/A"}</p>
                  <p className="text-gray-600">{lab.address || "N/A"}</p>
                  <p className="text-gray-600">SR: {lab.sr_no || "N/A"}</p>
                  <p className="text-gray-600">
                    Age/Gender: {lab.age || "N/A"} / {lab.gender || "N/A"}
                  </p>
                  <p className="text-gray-600">
                    Total: {lab.total_amount || "N/A"}
                  </p>

                  <div className="flex gap-2 pt-2">
                    <button
                      className="bg-teal-600 hover:bg-teal-700 text-white flex items-center px-2 py-1 rounded-md text-xs"
                      // onClick={() => switchView("view", lab)}
                    >
                      <AiOutlineEye className="mr-1" /> View
                    </button>
                    <button
                      className="bg-blue-600 hover:bg-blue-700 text-white flex items-center px-2 py-1 rounded-md text-xs"
                      // onClick={() => switchView("update", lab)}
                    >
                      <AiOutlineEdit className="mr-1" /> Update
                    </button>
                    <button
                      className="bg-red-600 hover:bg-red-700 text-white flex items-center px-2 py-1 rounded-md text-xs"
                      // onClick={() => switchView("delete", lab)}
                    >
                      <AiOutlineDelete className="mr-1" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lab;
