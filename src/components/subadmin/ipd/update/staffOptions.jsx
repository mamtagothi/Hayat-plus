import useStaffVM from "../../../../viewmodels/sub admin/useStaffVM";
import { useDispatch } from "react-redux";

function Staff({ commonStaff, setCommonStaff }) {
  const { allStaff } = useStaffVM();
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col space-y-0.5">
      <label className="font-semibold mb-1">Staff</label>
      <select
        value={commonStaff}
        required={true}
        onChange={(e) => {
          setCommonStaff(e.target.value);
          dispatch({ type: "DailyRound/addStaffToPayload", payload: parseInt(e.target.value) });
        }}
        className="bg-white border border-gray-300 rounded-md px-3 py-2 text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="">Select</option>
        {allStaff?.map((staff) => (
          <option key={staff.id} value={staff.id}>
            {staff.staff_name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Staff;
