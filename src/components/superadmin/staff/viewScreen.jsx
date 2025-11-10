import React, { useEffect, useState } from "react";
import BackBtn from "../../BackBtn";
import { LuWallet } from "react-icons/lu";
import AddStaffPayment from "./staffpaymentForm";
import useStaffVM from "../../../viewmodels/sub admin/useStaffVM";
import Loader from "../../Loader";

const StaffPayment = ({ onBack, data }) => {
  const staffName = data.staff_name;
  const [view, setView] = useState("");
  const [staff, setStaff] = useState(null);
  const { allStaff, deleteStaffSalaryDetails, changeStatus } = useStaffVM();

  useEffect(() => {
    const result = allStaff.find((d) => d.id === data.id);
    console.log(result, "this is real time data");

    setStaff(result);
  }, [allStaff, data.id]);

  if (view === "add" || view?.mode === "edit") {
    return (
      <AddStaffPayment
        onBack={() => setView("")}
        staff={staff}
        payment={view?.payment || null} // pass payment only in edit
        index={view?.index}
      />
    );
  }

  if (staff === null) {
    return <Loader />;
  }
  const hasPayments = staff.salary_detail.length > 0;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-between">
      <div className="container mx-auto p-4">
        <div className="flex items-center justify-between mb-6">
          <BackBtn heading={staffName} onBack={onBack} />
        </div>

        {hasPayments ? (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center mr-3">
                <span className="text-white font-semibold">
                  {staffName.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-gray-800 font-semibold">{staffName}</p>
                <p>Department: {staff.department}</p>
                <p>Mobile: +91 {staff.mobile_no}</p>
                <p>Email: {staff.email}</p>
                <p>Timings: {staff.work_timings}</p>
                <p>Salary: ₹{staff.base_monthly_salary.toFixed(2)}</p>
                <p>
                  Joined: {new Date(staff.date_of_joining).toLocaleDateString()}
                </p>
              </div>
            </div>

            {staff.salary_detail.map((payment, index) => (
              <div
                key={index}
                className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 flex justify-between items-center"
              >
                <div>
                  <p className="text-gray-600">
                    {payment.month} {payment.year}
                  </p>
                  <p className="text-blue-600 font-semibold">
                    ₹{payment.net_payable.toFixed(2)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setView({ mode: "edit", payment, index })}
                    className="px-3 py-1.5 text-sm cursor-pointer font-medium text-blue-600 bg-blue-50 rounded-full border border-blue-200 hover:bg-blue-100 transition-colors duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={async () => {
                      const confirmation = window.confirm(
                        "Deleting Staff Salary Cannot Be Undone"
                      );
                      if (confirmation) {
                        const res = await deleteStaffSalaryDetails(
                          staff.id,
                          index
                        );
                        if (res.message === `Item at index ${index} deleted`) {
                          changeStatus();
                        } else {
                          alert("Error in deleting process");
                        }
                        console.log(res, "this is the delete res");
                      }
                    }}
                    className="px-3 py-1.5 text-sm cursor-pointer font-medium text-red-600 bg-red-50 rounded-full border border-red-200 hover:bg-red-100 transition-colors duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex justify-center mb-4">
              <LuWallet className="w-16 h-16 text-blue-600" />
            </div>
            <p className="text-gray-600 mb-2">No payments recorded yet</p>
            <p className="text-gray-500">Start managing {staffName} payments</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-4 right-4">
        <button
          onClick={() => setView("add")}
          className="bg-blue-600 text-white cursor-pointer px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
        >
          + Add Payment
        </button>
      </div>
    </div>
  );
};

export default StaffPayment;
